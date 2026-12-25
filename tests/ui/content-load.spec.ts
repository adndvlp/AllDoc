import {expect,test} from '@playwright/test';
import {markdownCatalog} from '../../src/content/generated/catalog';

if (process.env.PLAYWRIGHT_CONTENT_PREVIEW==='1') {
  test('vista previa de lectura sin editor ni segundo servidor',async({page})=>{
    test.setTimeout(90_000);
    const engine:string[]=[];
    page.on('request',request=>{
      const url=new URL(request.url());
      if (url.port==='3001' || url.pathname.endsWith('.wasm')) engine.push(url.href);
    });
    for (const [path,label] of [
      ['excel/libro-hojas-y-celdas/rangos-y-seleccion','Rangos y selección'],
      ['sql/select','SELECT'],
    ]) {
      await page.goto('/apuntes/analisis-de-datos/'+path,{waitUntil:'networkidle'});
      await expect(page.locator('html')).toHaveAttribute('data-has-hydrated','true');
      await expect(page.getByRole('heading',{level:1})).toHaveText(label);
      if (label==='SELECT') await expect(page.locator('article pre').first()).toContainText('SELECT');
      else await expect(page.locator('[data-content-sheet] td[data-selected]')).toHaveCount(8);
      await expect(page.locator('[data-practice-example], [data-practice-trigger]')).toHaveCount(0);
      await expect(page.getByRole('button',{name:'Guardar en favoritos',exact:true})).toBeVisible();
    }
    expect(engine).toEqual([]);
  });
}

const examples=[
  ['portada','/',''],
  ['excel','/apuntes/analisis-de-datos/excel/libro-hojas-y-celdas/rangos-y-seleccion','excel-libro-hojas-y-celdas'],
  ['google-sheets','/apuntes/analisis-de-datos/google-sheets/celdas-y-rangos/definicion','google-sheets-celdas-y-rangos'],
  ['powerbi','/apuntes/analisis-de-datos/powerbi/visuales-basicos/definicion','powerbi-visuales-basicos'],
  ['tableau','/apuntes/analisis-de-datos/tableau/graficos-basicos/definicion','tableau-graficos-basicos'],
  ['pandas','/apuntes/analisis-de-datos/pandas/series-y-dataframe/definicion','pandas-series-y-dataframe'],
];

// La medición de migración recorre también el primer grupo de cada curso activado.
if (process.env.ALLDOC_CONTENT_METRICS==='1') {
  for (const tool of markdownCatalog.technologies) {
    if (!tool.slot || examples.some(([name])=>name===tool.id)) continue;
    const path=tool.areaId+'/'+tool.id;
    const group=markdownCatalog.groups.find(group=>group.toolKey===path)!;
    examples.push([tool.id,'/apuntes/'+path+'/'+group.id+'/definicion',tool.id+'-'+group.id]);
  }
}

for (const [name,url,chapter] of examples) test('lectura bajo demanda de '+name,async({page},info)=>{
  const requests:string[]=[];
  page.on('request',req=>requests.push(new URL(req.url()).pathname));
  await page.goto(url,{waitUntil:'networkidle'});
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated','true');
  const resources=await page.evaluate(()=>{
    const scripts=(performance.getEntriesByType('resource') as PerformanceResourceTiming[])
      .filter(row=>new URL(row.name).pathname.endsWith('.js'));
    return {scripts:scripts.length,bytes:scripts.reduce((total,item)=>total+item.decodedBodySize,0)};
  });
  // Un grupo reescrito se publica como notes-v1.<área>.<tecnología>.<grupo>; los demás, como notes-<tecnología>-<grupo>.
  const groups=requests.filter(p=>p.includes('/assets/js/notes-')).map(p=>{
    const [name,...rest]=p.split('/').at(-1)!.split('.');
    return name==='notes-v1'?'notes-'+rest.slice(1,-2).join('-'):name;
  });
  const data=JSON.stringify({name,...resources,groups});
  await info.attach('lectura',{body:data,contentType:'application/json'});
  if(process.env.ALLDOC_CONTENT_METRICS==='1') console.log('lectura '+data);
  expect(requests.filter(url=>/\.wasm$|practice-session|practice-editor|practice-.*bridge|\/frame\.html|\/practice\/.*\/datos\./.test(url))).toEqual([]);
  expect(groups).toEqual(chapter?['notes-'+chapter]:[]);
});

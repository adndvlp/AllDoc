import {expect,test} from '@playwright/test';

const examples = [
  {course:'excel', path:'libro-hojas-y-celdas/rangos-y-seleccion', title:'Rangos y selección', bars:[]},
  {course:'powerbi', path:'visuales-basicos/definicion', title:'Visuales básicos', bars:[['Tecnologia',650],['Muebles',450]]},
  {course:'tableau', path:'graficos-basicos/definicion', title:'Gráficos básicos', bars:[['Norte',700],['Sur',1050]]},
] as const;

for (const {course,path,title,bars} of examples) {
  test(course+' se puede estudiar sin motor y con el texto al 200 %',async ({page},info)=>{
    const requests:string[]=[];
    page.on('request',request=>requests.push(request.url()));
    await page.route('http://localhost:4174/**',route=>route.abort());
    const url='/apuntes/analisis-de-datos/'+course+'/'+path;
    await page.goto(url,{waitUntil:'networkidle'});
    await expect(page.getByRole('heading',{level:1})).toHaveText(title);
    const example=page.locator(`[data-${course}-example]`).first();
    const figure=example.locator('figure');
    await expect(figure).toBeVisible();
    await expect(example.locator('[data-practice-example]')).toHaveCount(0);
    await expect(page.locator('article a[download]').first()).toHaveAttribute('href',new RegExp('/practice/'+course+'/'));
    if (course==='excel') {
      await expect(figure.getByText('Cuadro de nombres')).toBeVisible();
      await expect(figure.locator('[data-cell="I1"]')).toHaveText('amount');
      await expect(figure.locator('[data-selected]')).toHaveCount(8);
      await expect(figure.locator('[data-cell="I9"]')).toHaveAttribute('data-selected','true');
      await expect(page.getByRole('button',{name:'Practicar Excel'})).toBeVisible();
      if (page.viewportSize()!.width <= 768) {
        await figure.locator('figcaption').evaluate(el=>el.scrollIntoView({block:'end'}));
        const caption = (await figure.locator('figcaption').boundingBox())!;
        const trigger = (await page.locator('[data-practice-trigger]').boundingBox())!;
        expect(caption.y + caption.height).toBeLessThanOrEqual(trigger.y+1);
      }
      const region=figure.getByRole('region',{name:'Celdas de Sales'});
      await region.focus();
      await expect(region).toBeFocused();
    } else {
      const widths:number[]=[];
      await expect(figure.locator('table tbody tr')).toHaveCount(bars.length);
      for (const [label,count] of bars) {
        const bar=figure.locator(`[data-bar="${label}"]`);
        await expect(bar).toBeVisible();
        await expect(figure.locator('table tr').filter({hasText:label})).toContainText(String(count));
        await expect(figure.locator('strong').filter({hasText:String(count)})).toBeVisible();
        widths.push((await bar.boundingBox())!.width);
      }
      expect(widths[0]/widths[1]).toBeCloseTo(bars[0][1]/bars[1][1],2);
      await expect(page.locator('[data-practice-trigger]')).toHaveCount(0);
    }
    await figure.screenshot({path:info.outputPath(course+'.png')});
    const summary=example.locator('details summary').first();
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(example.locator('details[open]')).toHaveCount(1);
    await page.evaluate(()=>document.documentElement.style.fontSize='200%');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    expect(await figure.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
    for (const direction of ['prev','next']) {
      const link=page.locator('.pagination-nav__link--'+direction);
      const href=await link.getAttribute('href');
      await link.click();
      await expect(page).toHaveURL(href!);
      await page.goBack();
      await expect(page).toHaveURL(url);
    }
    expect(requests.filter(x=>/localhost:4174|\.wasm|practice-session|practice-editor|[Ww]orker\.js/.test(x))).toEqual([]);
  });
}

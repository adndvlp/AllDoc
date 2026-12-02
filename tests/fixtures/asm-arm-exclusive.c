#include <pthread.h>
#include <stdint.h>

extern void incrementar(uint32_t *contador);

static uint32_t contador;

static void *sumar(void *unused)
{
    (void)unused;
    for (unsigned i = 0; i < 20000; ++i)
        incrementar(&contador);
    return 0;
}

int main(void)
{
    pthread_t hilo;
    if (pthread_create(&hilo, 0, sumar, 0) != 0)
        return 2;
    sumar(0);
    if (pthread_join(hilo, 0) != 0)
        return 3;
    return contador != 40000;
}

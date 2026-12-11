#include <stdint.h>

#if defined(_WIN32)
#define EXPORTAR __declspec(dllexport)
#else
#define EXPORTAR
#endif

EXPORTAR int32_t alldoc_sum(int32_t izquierda, int32_t derecha)
{
    return izquierda + derecha;
}

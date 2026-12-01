#include <stdint.h>
#include <string.h>
#include <unicorn/unicorn.h>
#include <unicorn/arm.h>

enum { RETURNED, INSTRUCTION_LIMIT, CPU_ERROR, SETUP_ERROR };
enum { KIND, ERROR_CODE, R0, CPSR, PC, STACK_WORD, MODEL, VERSION, R4, SP, LR, WORDS };
enum { PAGE_SIZE = 0x1000 };
static const uint8_t zero_page[PAGE_SIZE];

int arm_run(const uint8_t *code, uint32_t length, uint32_t *result, uint32_t thumb) {
    const uint32_t code_start = 0x10000, stop = 0x20000, stack = 0x30000;
    const uint32_t sp = stack + PAGE_SIZE, user_a32 = 0x10;
    const uint32_t xpsr_thumb = 1u << 24, return_address = stop | thumb;
    const int expected_model = thumb ? UC_CPU_ARM_CORTEX_M0 : UC_CPU_ARM_1176;
    const int psr = thumb ? UC_ARM_REG_XPSR : UC_ARM_REG_CPSR;
    memset(result, 0, WORDS * sizeof(uint32_t));
    result[KIND] = SETUP_ERROR;
    result[VERSION] = uc_version(NULL, NULL);
    if (thumb > 1 || !length || length > 0x10000 || length % (thumb ? 2 : 4)) return SETUP_ERROR;

    uc_engine *cpu;
    /* UC_MODE_MCLASS selects Cortex-M33 in this Unicorn revision. Choose M0 explicitly. */
    uc_err error = uc_open(UC_ARCH_ARM, thumb ? UC_MODE_THUMB : UC_MODE_ARM, &cpu);
    if (error != UC_ERR_OK) {
        result[ERROR_CODE] = error;
        return SETUP_ERROR;
    }
    int model = -1;
    const uint32_t code_capacity = (length + PAGE_SIZE - 1) & ~(PAGE_SIZE - 1);
#define CHECK(action) do { error = (action); if (error != UC_ERR_OK) goto done; } while (0)
    CHECK(uc_ctl_set_cpu_model(cpu, expected_model));
    CHECK(uc_ctl_get_cpu_model(cpu, &model));
    result[MODEL] = (uint32_t)model;
    if (model != expected_model) { error = UC_ERR_ARG; goto done; }
    CHECK(uc_ctl_set_tcg_buffer_size(cpu, (uint32_t)(2 * 1024 * 1024)));
    CHECK(uc_mem_map(cpu, code_start, code_capacity, UC_PROT_READ | UC_PROT_WRITE));
    CHECK(uc_mem_write(cpu, code_start, code, length));
    /* Unicorn's Wasm allocator can reuse pages across uc_open/uc_close. */
    if (length < code_capacity) {
        CHECK(uc_mem_write(cpu, code_start + length, zero_page, code_capacity - length));
    }
    CHECK(uc_mem_protect(cpu, code_start, code_capacity, UC_PROT_READ | UC_PROT_EXEC));
    CHECK(uc_mem_map(cpu, stop, PAGE_SIZE, UC_PROT_READ | UC_PROT_WRITE));
    CHECK(uc_mem_write(cpu, stop, zero_page, PAGE_SIZE));
    CHECK(uc_mem_protect(cpu, stop, PAGE_SIZE, UC_PROT_READ | UC_PROT_EXEC));
    CHECK(uc_mem_map(cpu, stack, PAGE_SIZE, UC_PROT_READ | UC_PROT_WRITE));
    CHECK(uc_mem_write(cpu, stack, zero_page, PAGE_SIZE));
    CHECK(uc_reg_write(cpu, psr, thumb ? &xpsr_thumb : &user_a32));
    CHECK(uc_reg_write(cpu, UC_ARM_REG_SP, &sp));
    CHECK(uc_reg_write(cpu, UC_ARM_REG_LR, &return_address));

    const uc_err run = uc_emu_start(cpu, code_start | thumb, stop, 0, 100000);
    CHECK(uc_reg_read(cpu, UC_ARM_REG_R0, &result[R0]));
    CHECK(uc_reg_read(cpu, psr, &result[CPSR]));
    CHECK(uc_reg_read(cpu, UC_ARM_REG_PC, &result[PC]));
    CHECK(uc_reg_read(cpu, UC_ARM_REG_R4, &result[R4]));
    CHECK(uc_reg_read(cpu, UC_ARM_REG_SP, &result[SP]));
    CHECK(uc_reg_read(cpu, UC_ARM_REG_LR, &result[LR]));
    CHECK(uc_mem_read(cpu, sp - 4, &result[STACK_WORD], sizeof(uint32_t)));
    result[KIND] = run != UC_ERR_OK ? CPU_ERROR : result[PC] == stop ? RETURNED : INSTRUCTION_LIMIT;
    error = run;
done:
    result[ERROR_CODE] = error;
    uc_close(cpu);
    return result[KIND];
#undef CHECK
}

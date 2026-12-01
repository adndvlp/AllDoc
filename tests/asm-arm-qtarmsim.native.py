"""Run the notes with the ARMSim backend and firmware shipped in QtARMSim 2.0.4."""

import hashlib
import json
from pathlib import Path
import platform
import subprocess
import sys
from tempfile import TemporaryDirectory
from zipfile import ZipFile


def run_notes(package, compiler, directory, examples):
    backend = package / "armsim"
    sys.path.insert(0, str(backend))
    from armsim_module.read_elf import read_elf
    from armsim_module.server import MainServer, ORIG_DISP

    # Geometry used by the LCD view in QtARMSim 2.0.4.
    lcd_width = 40
    expected_registers = {
        "sumar-y-detener": {0: 12},
        "primer-programa-thumb": {0: 16},
        "guardar-y-leer": {2: 12},
        "llamar-printint": {},
        "texto-en-coordenadas": {},
        "dividir-49-entre-4": {0: 12, 1: 1},
    }
    assert {example["id"].split("/")[-1] for example in examples} == expected_registers.keys()
    for example in examples:
        simulator = MainServer(None, 0)
        firmware = backend / "armsim_module" / "Firmware.o"
        rom, _, symbols, binding = read_elf(str(firmware), firmware=True)
        simulator._firm_table = {name: address for name, address in symbols.items() if binding.get(name) == 1}
        simulator._firmware_block = rom
        filename = example["filename"]
        (directory / filename).write_text(example["code"] + "\n", encoding="utf-8")
        for config in (
            f"CONFIG PATH {directory}",
            f"CONFIG COMPILER {compiler}",
            "CONFIG ARGS -mcpu=cortex-m0 -mthumb -c",
        ):
            assert simulator.process(config).strip() == "OK", config
        result = simulator.process(f"ASSEMBLE {filename}").strip()
        assert result == "SUCCESS", (example["id"], result)
        result = simulator.process("EXECUTE ALL")
        assert result.startswith("END OF PROGRAM\r\n") and " wfi " in result, (example["id"], result)
        cpu = simulator.proc
        key = example["id"].split("/")[-1]
        for register, value in expected_registers[key].items():
            assert cpu.reg(register) == value, (example["id"], register, cpu.reg(register))
        if key == "guardar-y-leer":
            assert bytes(cpu.memory_byte(cpu.reg(1) + index) for index in range(4)) == b"\x0c\0\0\0"
        if key == "llamar-printint":
            assert bytes(cpu.memory_byte(ORIG_DISP + index) for index in range(2)) == b"42"
        if key == "texto-en-coordenadas":
            assert bytes(cpu.memory_byte(ORIG_DISP + lcd_width + index) for index in range(6)) == b"   ARM"
        print(example["id"] + " OK")


def main():
    wheel_path = Path(sys.argv[1])
    with wheel_path.open("rb") as wheel_file:
        digest = hashlib.file_digest(wheel_file, "sha256").hexdigest()
    assert digest == "2a5c29898e7400d4b6610e1723e3b61e8ac889cf75452c3169881b32cf98cae4", (
        "Se esperaba el wheel de QtARMSim 2.0.4 de PyPI"
    )
    toolchain = {
        ("Darwin", "arm64"): "macosARM",
        ("Darwin", "x86_64"): "macos",
        ("Linux", "aarch64"): "linuxARM",
        ("Linux", "x86_64"): "linux64",
    }[platform.system(), platform.machine()]
    prefix = f"qtarmsim/gcc-arm/{toolchain}/"
    examples = json.load(sys.stdin)
    with TemporaryDirectory(prefix="alldoc-arm-qt-") as temp, ZipFile(wheel_path) as wheel:
        directory = Path(temp)
        for entry in wheel.infolist():
            if entry.filename.startswith(("qtarmsim/armsim/armsim_module/", prefix)):
                extracted = Path(wheel.extract(entry, directory))
                if not entry.is_dir() and (mode := (entry.external_attr >> 16) & 0o777):
                    extracted.chmod(mode)
        compiler = directory / prefix / "bin/arm-none-eabi-gcc"
        compiler_version = subprocess.check_output([compiler, "--version"], text=True).splitlines()[0]
        print("QtARMSim 2.0.4 · " + compiler_version)
        run_notes(directory / "qtarmsim", compiler, directory, examples)


if __name__ == "__main__":
    main()

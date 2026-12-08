# Short commands for everyday work. CMake does the real build;
# this file only saves typing. Run `make help` to list them.

PRESET ?= debug

.PHONY: all build test run release clean help

all: build

# Configure only once: the build.ninja file exists after the first run.
build/$(PRESET)/build.ninja:
	cmake --preset $(PRESET)

build: build/$(PRESET)/build.ninja
	cmake --build --preset $(PRESET)

test: build
	ctest --preset $(PRESET)

run: build
	./build/$(PRESET)/src/mkdb

release:
	$(MAKE) build PRESET=release

clean:
	rm -rf build

help:
	@echo "make          build (debug, with sanitizers)"
	@echo "make test     build and run all tests"
	@echo "make run      build and start mkdb"
	@echo "make release  optimized build, no sanitizers"
	@echo "make clean    delete the build folder"

cmake_minimum_required(VERSION 3.28)
project(mkdb LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 23)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)          # plain C++23, no GNU extensions
set(CMAKE_EXPORT_COMPILE_COMMANDS ON)  # lets editors understand the code

option(MKDB_SANITIZE "Build with AddressSanitizer and UBSan" OFF)
if(MKDB_SANITIZE)
  add_compile_options(-fsanitize=address,undefined -fno-omit-frame-pointer)
  add_link_options(-fsanitize=address,undefined)
endif()

# GoogleTest, downloaded once at configure time.
include(FetchContent)
FetchContent_Declare(
  googletest
  URL https://github.com/google/googletest/archive/refs/tags/v1.17.0.tar.gz
  DOWNLOAD_EXTRACT_TIMESTAMP TRUE
)
FetchContent_MakeAvailable(googletest)

# Warnings for our code (added after GoogleTest so they don't apply to it).
add_compile_options(-Wall -Wextra -Wpedantic)

enable_testing()
add_subdirectory(src)
add_subdirectory(tests)

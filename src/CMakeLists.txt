# The REPL module: a library other code can link against.
add_library(mkdb_repl repl/repl.cpp)
# PUBLIC: anyone linking mkdb_repl can write #include "repl/repl.h"
target_include_directories(mkdb_repl PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})

# The mkdb program.
add_executable(mkdb main.cpp)
target_link_libraries(mkdb PRIVATE mkdb_repl)

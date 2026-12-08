include(GoogleTest)
add_executable(mkdb_tests repl_test.cpp)
target_link_libraries(mkdb_tests PRIVATE mkdb_repl GTest::gtest_main)
gtest_discover_tests(mkdb_tests)

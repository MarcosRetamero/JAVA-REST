@REM ----------------------------------------------------------------------------
@REM Maven Wrapper startup batch script for Windows
@REM ----------------------------------------------------------------------------
@echo off
setlocal

if "%JAVA_HOME%"=="" (
  set JAVA_EXEC=java
) else (
  set JAVA_EXEC=%JAVA_HOME%\bin\java.exe
)

set MAVEN_WRAPPER_JAR=.mvn\wrapper\maven-wrapper.jar
set MAVEN_WRAPPER_PROPERTIES=.mvn\wrapper\maven-wrapper.properties

%JAVA_EXEC% -jar %MAVEN_WRAPPER_JAR% %*
endlocal

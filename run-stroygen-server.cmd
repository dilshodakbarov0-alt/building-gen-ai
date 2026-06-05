@echo off
cd /d "%~dp0"
"C:\Users\User\AppData\Local\OpenAI\Codex\bin\node.exe" server.js > server.out.log 2> server.err.log

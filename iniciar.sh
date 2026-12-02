#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

echo "EGEL Plus COMPU | Práctica y Tutor IA Offline (Linux)"

if [ ! -f "egel_estudio.db" ]; then
  echo "Inicializando base de datos y biblioteca RAG..."
  python3 init_database.py
  python3 index_biblioteca.py
fi

export LLM_BACKEND="${LLM_BACKEND:-llamacpp}"
LLAMA_PID=""

cleanup() {
  if [ -n "${APP_PID:-}" ] && kill -0 "$APP_PID" 2>/dev/null; then
    kill "$APP_PID" 2>/dev/null || true
  fi
  if [ -n "$LLAMA_PID" ] && kill -0 "$LLAMA_PID" 2>/dev/null; then
    echo "Deteniendo llama-server (PID $LLAMA_PID)..."
    kill "$LLAMA_PID" 2>/dev/null || true
  fi
}
trap cleanup EXIT INT TERM

if [ "$LLM_BACKEND" = "llamacpp" ] && command -v llama-server >/dev/null 2>&1; then
  MODEL_GGUF="${LLAMACPP_MODEL:-$HOME/.local/share/llama-models/Qwen3-4B-Instruct-2507-Q4_K_M.gguf}"
  DRAFT_GGUF="${LLAMACPP_DRAFT_MODEL:-$HOME/.local/share/llama-models/Qwen3-0.6B-Q4_K_M.gguf}"
  if [ -f "$MODEL_GGUF" ] && ! curl -sf http://localhost:8080/health >/dev/null 2>&1; then
    DRAFT_ARGS=()
    if [ -f "$DRAFT_GGUF" ]; then
      echo "Iniciando llama-server (Vulkan + Speculative Decoding con 0.6B) en segundo plano..."
      DRAFT_ARGS=(-md "$DRAFT_GGUF" -ngld 99 --spec-draft-n-max 8 --spec-draft-p-min 0.75)
    else
      echo "Iniciando llama-server (Vulkan) en segundo plano..."
    fi
    nohup llama-server -m "$MODEL_GGUF" --alias Qwen3-4B-Instruct-2507-Q4_K_M --port 8080 -c 2048 -np 1 -ngl 99 -t 6 -fa on --cache-reuse 256 "${DRAFT_ARGS[@]}" >/tmp/llamacpp-egel.log 2>&1 &
    LLAMA_PID=$!
    for _ in $(seq 1 15); do
      curl -sf http://localhost:8080/health >/dev/null 2>&1 && break
      sleep 1
    done
  fi
elif [ "$LLM_BACKEND" = "ollama" ] && command -v ollama >/dev/null 2>&1; then
  if ! curl -sf http://localhost:11434/api/tags >/dev/null 2>&1; then
    echo "Iniciando Ollama en segundo plano..."
    nohup ollama serve >/tmp/ollama-egel.log 2>&1 &
    sleep 2
  fi
fi

echo "Abriendo servidor en http://localhost:8000/"
python3 app_server.py &
APP_PID=$!
wait "$APP_PID"

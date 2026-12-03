FROM python:3.12-slim-bookworm
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends poppler-utils && rm -rf /var/lib/apt/lists/*
COPY index.html preguntas.js index_biblioteca.py LICENSE ./
COPY conocimientos ./conocimientos
COPY hosting/server.py hosting/sara_auth.py hosting/tutor.py hosting/account.js ./hosting/
ENV EGEL_BIND=0.0.0.0 PORT=8000 PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
RUN python -c "import index_biblioteca as b; b.reindexar_biblioteca(db_path='/app/biblioteca.sqlite3', verbose=False)" && mkdir -p /data && chown 10001:10001 /data
USER 10001:10001
EXPOSE 8000
CMD ["python", "-m", "hosting.server"]

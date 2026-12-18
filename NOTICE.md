# Créditos e licenças de terceiros

O Agente de Reuniões é distribuído sob a [GNU AGPL v3.0 ou posterior](LICENSE). Ele depende de projetos
de terceiros, cada um com a sua licença. Esta lista cobre os componentes principais; a lista completa de
dependências está em `package-lock.json` (Node) e em `apps/*/uv.lock` (Python). Confira a licença
de cada pacote e de cada modelo antes de redistribuir.

## Transcrição e diarização (apps/worker-gpu)

| Componente | Uso | Licença |
|---|---|---|
| [OpenAI Whisper](https://github.com/openai/whisper) (modelos) | Reconhecimento de fala | MIT |
| [faster-whisper](https://github.com/SYSTRAN/faster-whisper) | Execução do Whisper na GPU (CTranslate2) | MIT |
| [pyannote.audio](https://github.com/pyannote/pyannote-audio) | Diarização de falantes | MIT |
| Modelo `pyannote/speaker-diarization-community-1` | Pipeline de diarização, baixado do Hugging Face | Veja o cartão do modelo no Hugging Face (exige aceitar os termos) |
| [PyTorch](https://pytorch.org), torchaudio, torchcodec | Inferência na GPU | BSD-3-Clause / BSD-2-Clause |
| [FastAPI](https://fastapi.tiangolo.com), [Uvicorn](https://www.uvicorn.org) | API do worker | MIT / BSD-3-Clause |
| [NumPy](https://numpy.org) | Processamento de áudio | BSD-3-Clause |

## Agente do desktop (apps/host-agent)

| Componente | Licença |
|---|---|
| [HTTPX](https://www.python-httpx.org) | BSD-3-Clause |
| [websockets](https://websockets.readthedocs.io) | BSD-3-Clause |

## Backend e frontend (apps/backend, apps/frontend)

| Componente | Licença |
|---|---|
| [Express](https://expressjs.com), cookie-parser, express-rate-limit, [Helmet](https://helmetjs.github.io), Multer, [ws](https://github.com/websockets/ws), [pg](https://node-postgres.com), [Zod](https://zod.dev) | MIT |
| [Playwright](https://playwright.dev) | Apache-2.0 |
| [node-ical](https://github.com/jens-maus/node-ical) | Apache-2.0 |
| [React](https://react.dev), React Router, [Vite](https://vite.dev), [Vitest](https://vitest.dev), tsx | MIT |
| [TypeScript](https://www.typescriptlang.org) | Apache-2.0 |
| [Lucide](https://lucide.dev) (`lucide-react`) | ISC |

## Infraestrutura (imagens Docker)

| Componente | Licença |
|---|---|
| [PostgreSQL](https://www.postgresql.org) e [pgvector](https://github.com/pgvector/pgvector) | PostgreSQL License |
| [Caddy](https://caddyserver.com) | Apache-2.0 |
| [Ollama](https://ollama.com) (embeddings da busca) | MIT |
| Modelo [bge-m3](https://huggingface.co/BAAI/bge-m3) (embeddings, via Ollama) | MIT (confira o cartão do modelo) |
| Imagem base `nvidia/cuda` (worker-gpu) | Termos da NVIDIA (EULA do CUDA) |
| Imagem base `mcr.microsoft.com/playwright` | Apache-2.0 |

Os nomes Microsoft Teams, Google Meet, Outlook, Hugging Face, NVIDIA e demais marcas pertencem aos seus
respectivos donos. Este projeto não é afiliado a eles.

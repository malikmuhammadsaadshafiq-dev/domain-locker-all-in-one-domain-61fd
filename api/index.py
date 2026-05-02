from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Import models before init_db so Base.metadata is populated
import api.models  # noqa: F401

from api.core.database import init_db
from api.routes.auth import router as auth_router
from api.routes.domains import router as domains_router
from api.routes.domain_extras import router as domain_extras_router
from api.routes.registrars import router as registrars_router
from api.routes.alerts import router as alerts_router
from api.routes.portfolio import router as portfolio_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    try:
        from api.services.scheduler import start_scheduler
        start_scheduler()
    except Exception as e:
        print(f"[SCHEDULER] Could not start background scheduler: {e}")
    yield


app = FastAPI(
    title="Domain Locker API",
    description="All-in-one domain portfolio manager — WHOIS, DNS, SSL, health scoring.",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(domains_router)
app.include_router(domain_extras_router)
app.include_router(registrars_router)
app.include_router(alerts_router)
app.include_router(portfolio_router)


@app.get("/health", tags=["health"])
async def health_check():
    return {"status": "ok", "service": "domain-locker"}

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas import GameScoreCreate, GameScoreResponse, LeaderboardResponse, LeaderboardItem
from app.crud import create_game_score, get_leaderboard, get_game_scores, get_high_score
from app.models import GameScore

router = APIRouter(prefix="/api/scores", tags=["游戏分数"])


@router.get("/leaderboard", response_model=LeaderboardResponse)
def get_leaderboard_data(
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db)
):
    scores = get_leaderboard(db, limit=limit)
    items = []
    for i, score in enumerate(scores):
        items.append(LeaderboardItem(
            rank=i + 1,
            player_name=score.player_name,
            score=score.score,
            distance=score.distance,
            max_speed=score.max_speed,
            created_at=score.created_at
        ))
    
    return {"total": len(items), "items": items}


@router.get("/high-score")
def get_high_score_value(db: Session = Depends(get_db)):
    high_score = get_high_score(db)
    return {"high_score": high_score}


@router.get("", response_model=List[GameScoreResponse])
def list_scores(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=100),
    db: Session = Depends(get_db)
):
    return get_game_scores(db, skip=skip, limit=limit)


@router.post("", response_model=GameScoreResponse, status_code=201)
def submit_score(
    score: GameScoreCreate,
    db: Session = Depends(get_db)
):
    return create_game_score(db, score)

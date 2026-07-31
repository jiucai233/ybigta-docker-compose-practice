# Docker Compose Practice Hub

## Project Overview
A comprehensive learning environment for implementing a Docker-based application with React, Node.js, PostgreSQL, and Redis.

## Structure
```
backend/    Node.js API + Dockerfile + init.sql
frontend/   React (Vite) + Dockerfile (nginx)
docker-compose.yaml
```
Both `backend/` and `frontend/` are self-contained: `cd` into either one and `docker build -t <name> .` works.

---

# 실습 명령어

> ⚠️ **PPT에서 복사하지 마세요.** PDF/PPT의 공백이 일반 공백이 아니라서
> `zsh: command not found: docker build -t ...` 라는 이상한 에러가 납니다.
> 아래 코드 블록의 복사 버튼을 쓰거나 직접 타이핑하세요.

`[account_id]` 는 본인의 DockerHub 계정명으로 바꿔주세요.

## 0. 준비

```bash
git clone https://github.com/jiucai233/ybigta-docker-compose-practice.git
cd ybigta-docker-compose-practice
docker login
```

## 1. Image build

```bash
cd backend
docker build -t docker-prac-be .

cd ../frontend
docker build -t docker-prac-fe .
```

맨 뒤의 **점(`.`)** 을 빠뜨리지 마세요. 현재 디렉토리를 build context로 쓴다는 뜻입니다.

```bash
docker images        # 잘 만들어졌는지 확인
```

## 2. Tag & Push

```bash
docker tag docker-prac-be [account_id]/docker-prac-be:latest
docker tag docker-prac-fe [account_id]/docker-prac-fe:latest

docker push [account_id]/docker-prac-be:latest
docker push [account_id]/docker-prac-fe:latest
```

DockerHub에 올리려면 이름이 반드시 `계정명/이미지명:태그` 형식이어야 합니다.
push 후 [hub.docker.com](https://hub.docker.com) 에서 **Visibility가 Public인지** 확인하세요.

## 3. Container 실행

```bash
docker run --rm -d -p 5001:5000 [account_id]/docker-prac-be:latest
docker run --rm -d -p 3000:80   [account_id]/docker-prac-fe:latest
```

| 옵션 | 뜻 |
|---|---|
| `--rm` | 컨테이너가 멈추면 자동 삭제 |
| `-d` | 백그라운드 실행 |
| `-p 5001:5000` | `[호스트]:[컨테이너]` — 좌우가 같을 필요 없음 |

backend는 컨테이너 안에서 5000번, frontend는 nginx라서 **80번**을 씁니다.
오른쪽 숫자는 앱이 정한 것이라 바꿀 수 없고, 왼쪽은 자유입니다.

확인:

```bash
curl http://localhost:5001/api/health   # Backend is running...
open http://localhost:3000              # 화면이 뜨면 성공
```

> 이 단계에서 화면은 뜨지만 **숫자를 제출하면 실패**합니다. 정상입니다.
> 컨테이너를 하나씩 띄우는 것만으로는 앱이 동작하지 않습니다 → 그래서 Compose가 필요합니다.

## 4. 컨테이너 다루기

```bash
docker ps                  # 실행 중인 컨테이너
docker ps -a               # 멈춘 것까지 전부
docker logs <id>           # 로그 확인 (안 될 때 제일 먼저 볼 것)
docker inspect <id>        # 상세 정보 (JSON)
docker stop <id>           # 정지
docker rm <id>             # 삭제
docker images              # 이미지 목록
docker rmi <IMAGE_ID>      # 이미지 삭제
```

## 5. Docker Compose

> ⚠️ **먼저 3단계에서 띄운 컨테이너를 꺼주세요.** 포트 3000이 겹칩니다.
> ```bash
> docker ps                    # 뭐가 떠 있는지 확인
> docker stop <fe_id> <be_id>
> ```

compose는 Dockerfile을 보고 이미지를 직접 만들기 때문에,
1~3단계를 건너뛰고 **바로 이것만 실행해도 동작합니다.**

```bash
docker compose up --build   # 최초 1회 (빌드 포함)
docker compose up -d        # 이후 (백그라운드)
docker compose ps           # 상태 확인
docker compose logs -f      # 로그 실시간 확인
docker compose down         # 정리
docker compose down -v      # 볼륨(DB 데이터)까지 삭제
```

→ [http://localhost:3000](http://localhost:3000) — 이번엔 **버튼까지 동작**합니다.

특정 서비스만 띄울 수도 있습니다:

```bash
docker compose up -d db redis    # 의존성만 먼저
```

## 자주 나오는 문제

| 증상 | 원인 / 해결 |
|---|---|
| `command not found: docker build -t ...` | PPT에서 복사한 공백 문제. 직접 타이핑하세요 |
| `Cannot connect to the Docker daemon` | Docker Desktop이 꺼져 있습니다 |
| `docker buildx build requires 1 argument` | 맨 뒤의 **점(`.`)** 을 빠뜨렸습니다 |
| 포트를 바꾸고 싶을 때 | frontend와 backend를 **세트로**: `3001` ↔ `5001` |
| `Bind for 0.0.0.0:3000 failed: port is already allocated` | 3단계에서 띄운 컨테이너가 아직 살아있습니다. `docker ps` 로 확인 후 `docker stop <id>` |
| 3000번 포트가 이미 사용 중 | `docker compose down` 후 다시 시도 |

---

## Prerequisites

Before you begin, ensure you have the following installed:
*   **Node.js** (LTS recommended)
*   **npm** (comes with Node.js)
*   **Docker Desktop** (or Docker Engine and Docker Compose)

## Running the Application

There are two primary ways to run this application:

### 1. For Frontend Development (using `npm run dev`)

This method is recommended when you are actively developing the frontend, as it provides a fast development server with features like Hot Module Replacement (HMR).

1.  **Stop any running Docker containers** that might be using port 3000:
    ```bash
    docker compose down
    ```
2.  **Navigate to the `frontend/` directory** (where `package.json` is located).
3.  **Install frontend dependencies**:
    ```bash
    npm install
    ```
4.  **Start the frontend development server**:
    ```bash
    npm run dev
    ```
    The frontend application will be available at `http://localhost:3000/`.

### 2. Full-stack with Docker Compose (Production-like environment)

This method builds and runs both the frontend and backend services, along with PostgreSQL and Redis, in a containerized environment. This is suitable for testing the full application stack or for deployment.

1.  **Build and run the Docker containers**:
    ```bash
    docker compose up --build
    ```
    This command will:
    *   Build the backend service.
    *   Build the frontend service (using Nginx to serve the production build).
    *   Start PostgreSQL, Redis, backend, and frontend containers.

2.  **Access the application**:
    The frontend application will be available at `http://localhost:3000/`.

    *Note: The backend API will be accessible internally within the Docker network. If you need to access it directly, check your `docker-compose.yaml` for port mappings (e.g., `http://localhost:5000/`).*
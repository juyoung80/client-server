
## 웹 서버 만들기
- Language: Javascript
- 개발환경 : Node.js 설치
- 서버 설치 명령어(package.json 생성): npm init -y
  
### server
- cors 설치 :  npm i cors
  app.use(cors({
      origin: 'http://localhost:5173', 
  }));


### client
- 비동기처리 : axios
  npm i axios
- const api = axios.create({
    baseURL: 'http://localhost:8000'
  })
- 시간포멧변경 : dayjs
  npm i dayjs
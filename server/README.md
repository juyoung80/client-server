
## 웹 서버 만들기
- Language: Javascript
- 개발환경 : Node.js 설치
- 서버 설치 명령어(package.json 생성): npm init -y
  
### Express 설치
- Express: Node.js 기반에서 동작하는 웹 서버 프레임워크
- 설치 : npm install express
- import 사용 - ES6 문법
- package.json에 "type": "module"로 변경
- 서버 자동 실행 : nodemon 설치 <br/>
  npm i nodemon<br/>
  package.json에 추가("scripts"에 넣어줘야함)<br/>
  "start": "nodemon index.js"<br/>
  실행 명령어 : npx nodemon index

## DB 연결
### mysql2 라이브러리 설치
- npm install mysql2

### mysql DBMS 연결 설정
// mysql 연결
const db = mysql.createConnection({
    host: 'localhost',
    user: 'jsuser',
    password: 'js1234',
    database: 'jsdb'
});

### rest api
- 상품 조회: app.get()
- 상품 등록: app.post()
- 상품 수정: app.put()
- 상품 삭제: app.delete()

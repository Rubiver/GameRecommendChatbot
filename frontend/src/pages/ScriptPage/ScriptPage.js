import React, {useState, useRef, useEffect } from 'react';
import { Container, Row, Col, Navbar, Nav, Card, Form, Button, ListGroup } from 'react-bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css'; // Import Bootstrap Icons
import 'bootstrap/dist/css/bootstrap.min.css'; // Don't forget to import Bootstrap CSS
import * as bootstrap from 'bootstrap';
import styles from './ScriptPage.module.css'; // Import your CSS module
import axios from 'axios'; // Axios for HTTP requests
function ScriptPage() {
    const [isLoading, setIsLoading] = useState(false); // 로딩 상태 추가
    const offcanvasElementList = document.querySelectorAll('.offcanvas');
    const offcanvasList = [...offcanvasElementList].map(offcanvasEl => new bootstrap.Offcanvas(offcanvasEl));
    const [userQuestion, setUserQuestion] = useState("");
    const [scriptOutput, setScriptOutput] = useState("");
    const textareaRef = useRef(null); // 텍스트 영역 참조
    const messageEndRef = useRef(null); // 메시지 끝 참조 (스크롤을 위해)
    const [messages, setMessages] = useState([]); // 메시지 배열 추가

    useEffect(() => {
            if (textareaRef.current) {
            textareaRef.current.style.height = 'auto'; // 높이 초기화
            // scrollHeight는 요소의 실제 콘텐츠 높이 (패딩 포함, 보더 제외)
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
            }
    }, [userQuestion]); // userQuestion이 변경될 때마다 높이 조절

    useEffect(() => {
        // 메시지 배열이 변경될 때마다 스크롤을 맨 아래로 이동
        if (messageEndRef.current) {
            messageEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);

    const handleQuestionChange = (e) => {
        setUserQuestion(e.target.value);
    };
    const handleSubmitQuestion = async (event) => {
      event.preventDefault(); // 폼 제출 시 페이지 새로고침 방지
        if (!userQuestion.trim()) return; // 빈 질문 제출 방지
        

        const questionToSend = userQuestion.trim();
        
        // 여기에 사용자 질문을 처리하는 로직을 추가합니다.
        const newUserMessage = {
          id : Date.now(), // 고유 ID 생성
          type: 'user', 
          text: questionToSend,
        };

        setMessages(prevMessages => [...prevMessages, newUserMessage]); // 메시지 배열에 추가
        setUserQuestion(""); // 입력 필드 초기화
        if( textareaRef.current){
          textareaRef.current.style.height = 'auto'; // 입력 필드 높이 초기화
        }        
        
        setIsLoading(true); // 로딩 상태 시작

        try{
          //const response = await fetch('http://localhost:8080/api/chat', { // 실제 API URL로 변경
          console.log("버튼 눌렀음.");
          const response = await axios.post("/api/chat", {
              question: questionToSend, 
          });
          console.log("응답 받았음");          

          //const data = await response.json();
          const gptResponseText = response.data.answer || "GPT의 응답이 없습니다."; // API 응답에서 답변 추출
          
          const newGptMessage = {
            id : Date.now() + 1, // 고유 ID 생성 (사용자 메시지와 겹치지 않도록)
            type: 'gpt',
            text: gptResponseText, // 임시 응답
          };
          setMessages(prevMessages => [...prevMessages, newGptMessage]); // 메시지 배열에 추가
        } catch (error) {
          console.error("질문 처리 중 오류 발생:", error);
          // Axios 에러 처리 로직 (이전 답변에 포함된 더 상세한 에러 처리 로직을 사용하면 좋습니다)
          let errorMessage = "API 호출 중 알 수 없는 오류 발생.";
          if (error.response) {
            errorMessage = `서버 오류: ${error.response.status} - ${error.response.data?.message || '상세 내용 없음'}`;
          } else if (error.request) {
            errorMessage = "네트워크 오류: 서버에 연결할 수 없습니다.";
          } else {
            errorMessage = `클라이언트 오류: ${error.message}`;
          }
          setMessages(prevMessages => [...prevMessages, {id : Date.now +1, type:'bot', text : errorMessage}]); // 오류 메시지 추가
        }finally{
          setIsLoading(false); // 로딩 상태 종료
        }
    };

  return (    
    <Container fluid className="vh-100 d-flex flex-column"> {/* fluid makes it full width, vh-100 makes it full height */}
      {/* Top Bar (Optional, if you want a separate header) */}
      <Navbar bg="light" expand="lg" className="shadow-sm">
        <Container fluid>
          <Navbar.Brand href="#home">GPT App</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
            <Nav>
              <Nav.Link href="#username">Username</Nav.Link> {/* Or a user icon/dropdown */}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Row className="flex-grow-1"> {/* This row will take up remaining height */}
        {/* Left Sidebar */}
        <Col xs={1} className="bg-light border-end d-flex flex-column p-0 sideBar">
            <button class="sideBarBtn btn btn-default" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasScrolling" aria-controls="offcanvasScrolling">
                <i class="bi bi-list"></i>
            </button>

            <div class="offcanvas offcanvas-start" data-bs-scroll="true" data-bs-backdrop="false" tabindex="-1" id="offcanvasScrolling" aria-labelledby="offcanvasScrollingLabel">
                <div class="offcanvas-header">
                <h5 class="offcanvas-title" id="offcanvasScrollingLabel">Offcanvas with body scrolling</h5>
                <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                </div>
                <div class="offcanvas-body">
                    <p>Try scrolling the rest of the page to see this option in action.</p>
                </div>
            </div>
        </Col>

        {/* Main Chat Area */}
        <Col xs={11} className="d-flex flex-column">
          <div className="flex-grow-1 overflow-auto p-3"> {/* Chat messages will scroll here */}
            {/* 사용자 질문 및 GPT 응답 영역 */}
            {
              messages.map(message =>(
                message.type === 'user' ?
                <Card key={message.id} className={`mb-3 ${message.type === 'user' ? 'ms-auto bg-primary text-white' : 'me-auto bg-light'}`} style={{ maxWidth: '75%' }}>
                  <Card.Body>{message.text}</Card.Body>
                </Card> :
                <Card className="mb-3 me-auto bg-light" style={{ maxWidth: '75%' }}>
                  <Card.Body>{message.text}</Card.Body>
                </Card>
              ))              
            }            
          </div>

          {/* 사용자 질문 입력 영역 (하단 고정 및 확장) */}
          <div className={`${styles.userInputFixedArea} ${styles.geminiInputContainer}`}>
              <form onSubmit={handleSubmitQuestion} className={styles.geminiInputForm}>
              <textarea
                  ref={textareaRef}
                  className={styles.geminiTextarea}
                  placeholder="메시지 입력"
                  value={userQuestion}
                  onChange={handleQuestionChange}
                  rows={1} // 초기 높이
                  spellCheck="false" // 맞춤법 검사 비활성화 (선택 사항)
              />
              <button
                  type="submit"
                  className={styles.sendButton}
                  disabled={!userQuestion.trim()} // 입력 내용이 없으면 버튼 비활성화
              >
                  {/* 전송 아이콘 (예: SVG 또는 Font Awesome) */}
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                  </svg>
              </button>
              </form>
          </div>
          {/* Input Area */}
          {/*<div className="p-3 border-top bg-white">
            <Form>
              <div className="d-flex">
                <Form.Control
                  as="textarea"
                  rows={1}
                  placeholder="이곳에 사용자 질문을 입력"
                  className="me-2"
                  style={{ resize: 'none' }} // Prevent manual resizing
                />
                <Button variant="primary" type="submit" disabled={!userQuestion.trim()}>
                  <i className="bi bi-send"></i>
                </Button>
              </div>
            </Form>
          </div> */}
        </Col>
      </Row>
    </Container>
  );
}

export default ScriptPage;
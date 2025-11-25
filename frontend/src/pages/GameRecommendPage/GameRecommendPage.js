import React, {useState, useRef, useEffect } from 'react';
import { Container, Row, Col, Navbar, Nav, Card, Form, Button, ListGroup } from 'react-bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css'; // Import Bootstrap Icons
import 'bootstrap/dist/css/bootstrap.min.css'; // Don't forget to import Bootstrap CSS
import * as bootstrap from 'bootstrap';
import styles from './GameRecommendPage.module.css'; // Import your CSS module
import axios from 'axios'; // Axios for HTTP requests
function GameRecommendPage() {
    const [isLoading, setIsLoading] = useState(false); // 로딩 상태 추가
    const offcanvasElementList = document.querySelectorAll('.offcanvas');
    const offcanvasList = [...offcanvasElementList].map(offcanvasEl => new bootstrap.Offcanvas(offcanvasEl));
    const [userQuestion, setUserQuestion] = useState("");
    const [scriptOutput, setScriptOutput] = useState("");
    const [gameName, setGameName] = useState(""); // 게임 이름 상태 추가
    const [gameDescription, setGameDescription] = useState(""); // 게임 설명 상태 추가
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

    const handleGameNameChange = (e) => {
        setGameName(e.target.value);
    };
    const handleGameDescriptionChange = (e) => {
        setGameDescription(e.target.value);
    };

    const handleSubmitQuestion = async (event) => {
      event.preventDefault(); // 폼 제출 시 페이지 새로고침 방지
        if (!gameName.trim()) return; // 빈 질문 제출 방지
        
        //게임 이름과 설명을 저장
        const gameNameToSend = gameName.trim();
        const gameDescriptionToSend = gameDescription.trim();

        // 여기에 사용자 질문을 처리하는 로직을 추가합니다.
        const newUserMessage = {
          id : Date.now(), // 고유 ID 생성
          type: 'user', 
          text: `좋아하는 게임: ${gameNameToSend}, 어떤 점이 좋았는지: ${gameDescriptionToSend}`, // 메시지 텍스트
        };

        // 질문 확인 (디버깅용)
        console.log(newUserMessage);

        setMessages(prevMessages => [...prevMessages, newUserMessage]); // 메시지 배열에 추가
        setGameName(""); // 입력 필드 초기화
        setGameDescription(""); // 입력 필드 초기화
        
        // 입력하는 공간이 두개이기 때문에 사용 중단
        // if( textareaRef.current){
        //   textareaRef.current.style.height = 'auto'; // 입력 필드 높이 초기화
        // }        
        
        setIsLoading(true); // 로딩 상태 시작

        try{
          const response = await axios.post("/api/game", {
              enjoyedGameName: gameNameToSend, 
              likedAspects: gameDescriptionToSend,
          });
          console.log("응답 받았음", response); // 응답 데이터 확인      
          //recommendataion 배열을 받아 GPT 응답으로 생성
          
          const recommendedGames = response.data.recommendations;
          const errorMessage = response.data.errorMessage;
          // const gptResponseGameName = response.data.recommendations || "추천 게임이 없습니다."; // API 응답에서 추천 게임 이름 추출
          // const gptResponseIntroduction = response.data.introduction || "추천 게임 소개가 없습니다."; // API 응답에서 추천 게임 소개 추출
          // const gptResponseSimilarity = response.data.similarity || "추천 게임 유사도 정보가 없습니다."; // API 응답에서 추천 게임 유사도 정보 추출
          // const gptResponseGenre = response.data.genre || "추천 게임 장르 정보가 없습니다."; // API 응답에서 추천 게임 장르 정보 추출 
          if (errorMessage) {
            // 백엔드에서 에러 메시지가 넘어왔을 경우, 오류 메시지 전용 메시지 추가
            setMessages(prevMessages => [...prevMessages, {
                id: Date.now() + 1,
                type: 'gpt_error', // 새로운 타입: GPT 오류 메시지
                text: `추천 중 오류 발생: ${errorMessage}`,
            }]);
          } else if (recommendedGames && recommendedGames.length > 0) {
              // ⭐ 핵심 변경: 모든 추천 게임을 담을 단 하나의 메시지 객체 생성
              const gameRecommendationListMessage = {
                  id: Date.now() + 1, // 고유 ID
                  type: 'game_recommendations_list', // ⭐ 새로운 타입: 게임 목록을 담는 메시지
                  data: recommendedGames, // ⭐ recommendedGames 배열 전체를 `data` 필드에 저장
                  text: "다음 게임들을 추천합니다.", // 카드 내부에 표시할 시작 텍스트
              };

              console.log("gameRecommendationListMessage 객체 확인", gameRecommendationListMessage);

              // 단 하나의 메시지 객체를 `messages` 배열에 추가
              setMessages(prevMessages => [...prevMessages, gameRecommendationListMessage]);
          } else {
              // 추천된 게임이 없는 경우
              setMessages(prevMessages => [...prevMessages, {
                  id: Date.now() + 1,
                  type: 'gpt_no_recommendations', // 새로운 타입: 추천 없음 메시지
                  text: "추천된 게임이 없습니다. 다른 게임을 입력해보시겠어요?",
              }]);
          }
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
    <Container fluid className="d-flex flex-column overflow-hidden h-100"> {/* fluid makes it full width, vh-100 makes it full height */}
      {/* Top Bar (Optional, if you want a separate header) */}
      <Row className='align-items-center border' style={{ height: '60px' }}>
        <Col xs={6} className="bg-light p-2 align-items-left d-flex">
          <h5 className="mb-0">게임 추천 챗봇</h5>
        </Col>
        <Col xs={6} className="bg-light p-2 align-items-right d-flex">
          <div className="ms-auto">
            {/* <i className="bi bi-gear-fill"></i> */}
            <p>username</p>
          </div>
        </Col>
      </Row>
      <Row className="flex-grow-1 overflow-scroll" style={{ height: '730px' }}> {/* This row will take up remaining height */}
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
          <div className={`${styles.gptResponseContainer}`}> {/* Chat messages will scroll here */}
            {/* 사용자 질문 및 GPT 응답 영역 */}
              {messages.map(message => (
                <Card
                    key={message.id} // 항상 key prop을 최상위 Card에 부여
                    className={`mb-5 ${message.type === 'user' ? 'ms-auto bg-primary text-white' : 'me-auto bg-light'}`}
                    style={{ maxWidth: '75%' }}
                >
                    <Card.Body>
                        {message.type === 'user' ? (
                            // ⭐ 1. 사용자 메시지
                            <p>{message.text}</p>
                        ) : message.type === 'game_recommendations_list' && message.data && message.data.length > 0 ? (
                            // ⭐ 2. GPT 게임 추천 목록 메시지 (하나의 카드 안에 여러 게임)
                            <>
                                {/* 목록 시작을 알리는 텍스트 (옵션) */}
                                {message.text && <p style={{ fontWeight: 'bold' }}>{message.text}</p>}
                                {message.text && <hr className="my-2" />} {/* 구분선 */}

                                {/* message.data (게임 배열)를 순회하며 각 게임 정보 렌더링 */}
                                {message.data.map((game, index) => (
                                    <div key={index} style={{ marginBottom: index < message.data.length - 1 ? '15px' : '0' }}>
                                        {/* 각 게임의 정보 */}
                                        <h5 className="mb-1">게임 이름 : {game.name}</h5> {/* h4보다 작은 h5 사용 */}
                                        <p className="mb-1">{game.introduction}</p>
                                        <p className="mb-1">장르: {game.genre}</p>
                                        <p className="mb-0">유사도: {game.similarity}</p>
                                        {/* 마지막 게임이 아니면 구분선 추가 */}
                                        {index < message.data.length - 1 && <hr className="my-2" />}
                                    </div>
                                ))}
                            </>
                        ) : (
                            // ⭐ 3. GPT 일반 텍스트 메시지 또는 에러/추천 없음 메시지
                            // (`gpt_error`, `gpt_no_recommendations`, `bot_error` 등)
                            <p style={{ whiteSpace: 'pre-wrap' }}>
                                {message.text || "응답을 처리하는 중 오류가 발생했습니다."}
                            </p>
                        )}
                    </Card.Body>
                </Card>
            ))}
          </div>

          {/* 사용자 질문 입력 영역 (하단 고정 및 확장) */}
          <div className={`${styles.userInputFixedArea} ${styles.geminiInputContainer}`}>
              <form onSubmit={handleSubmitQuestion} className={styles.geminiInputForm}>
                <textarea
                    //ref={textareaRef}
                    className={styles.geminiTextarea}
                    placeholder="좋아하는 게임"
                    value={gameName}
                    onChange={handleGameNameChange}
                    rows={1} // 초기 높이
                    spellCheck="false" // 맞춤법 검사 비활성화 (선택 사항)
                />  
                <textarea
                    //ref={textareaRef}
                    className={styles.geminiTextarea}
                    placeholder="어떤 점이 좋았는지"
                    value={gameDescription}
                    onChange={handleGameDescriptionChange}
                    rows={1} // 초기 높이
                    spellCheck="false" // 맞춤법 검사 비활성화 (선택 사항)
                />
                <button
                    type="submit"
                    className={styles.sendButton}
                    disabled={!gameName.trim() && !gameDescription.trim()} // 입력 내용이 없으면 버튼 비활성화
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

export default GameRecommendPage;
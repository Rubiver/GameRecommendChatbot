import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Navbar, Nav, Form } from "react-bootstrap";
import { Container, Col, Row, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import styles from "./ScriptPage.module.css"; // CSS 모듈 임포트
import 'bootstrap-icons/font/bootstrap-icons.css';

function ScriptPage() {
    const [userQuestion, setUserQuestion] = useState("");
    const [scriptOutput, setScriptOutput] = useState("여기에 스크립트 결과가 표시됩니다.");
    const textareaRef = useRef(null); // 텍스트 영역 참조

    useEffect(() => {
            if (textareaRef.current) {
            textareaRef.current.style.height = 'auto'; // 높이 초기화
            // scrollHeight는 요소의 실제 콘텐츠 높이 (패딩 포함, 보더 제외)
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
            }
    }, [userQuestion]); // userQuestion이 변경될 때마다 높이 조절

    const handleQuestionChange = (e) => {
        setUserQuestion(e.target.value);
    };
    const handleSubmitQuestion = () => {
        // 여기에 사용자 질문을 처리하는 로직을 추가합니다.
        // 예를 들어, API 호출 등을 통해 스크립트 결과를 가져올 수 있습니다.
        console.log("사용자 질문:", userQuestion);
        // 임시로 스크립트 결과를 업데이트합니다.
        setScriptOutput(`사용자 질문: ${userQuestion}`);
        setUserQuestion(""); // 입력 필드 초기화
    };
  return (
    <Container fluid className="h-100 position-relative"> {/* ⭐ 전체 페이지를 감싸는 컨테이너 */}
        <div className={styles.pageRow}> {/* ⭐ Flexbox 컨테이너로 사이드바와 메인 콘텐츠를 감쌈 */}
        {/* ⭐ 사이드바 */}
        <div className={styles.sidebar}>
          <h3>Sidebar</h3>
          {/* 여기에 사이드바 메뉴 등 추가 */}
          <ul>
            <li>메뉴 1</li>
            <li>메뉴 2</li>
            <li>메뉴 3</li>
          </ul>
        </div>

        {/* ⭐ 메인 콘텐츠 영역 (사이드바 옆) */}
        <div className={styles.mainContent}>
          {/* 사용자 질문 영역 (상단) */}
          <div className={`${styles.topQuestionArea} p-2 border`}>
            <div>이곳에 사용자 질문이 표시될 수 있습니다. (상단)</div>
          </div>

          {/* 스크립트 출력 영역 (중앙) */}
          <div className={`${styles.scriptOutputArea} p-3 border`}>
            <div>{scriptOutput}</div>
          </div>
        </div>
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
    </Container>
    
  );
}
export default ScriptPage;
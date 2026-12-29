// ─────────────────────────────────────────
// 목표를 체크하면 글자에 취소선을 긋는 기능
// ─────────────────────────────────────────

// 1. 체크박스 찾기
// document         : 지금 열려 있는 HTML 문서 전체
// querySelectorAll : 괄호 안의 선택자에 맞는 요소를 "모두" 찾기
// ".target"        : class="target"인 요소 (CSS 선택자와 쓰는 법이 같음)
// const            : 찾은 결과를 checkboxes라는 이름으로 저장 (다른 값으로 다시 지정할 수 없음)
// → checkboxes에는 체크박스 5개가 목록으로 들어 있음
const checkboxes = document.querySelectorAll(".target");

// 2. 체크박스 5개에 같은 작업을 하나씩 반복하기
// forEach  : 목록에 있는 것을 처음부터 끝까지 하나씩 꺼내기
// checkbox : 이번 차례에 꺼낸 체크박스 1개 (이름은 자유롭게 지어도 됨)
checkboxes.forEach(function (checkbox) {

    // 3. 체크 상태가 바뀌는지 지켜보기
    // addEventListener : "이 일이 생기면 이 함수를 실행해 줘"라고 등록하기
    // "change"         : 체크하거나 체크를 풀 때 생기는 이벤트
    // function 안의 코드는 지금이 아니라, 체크가 바뀔 때마다 실행됨
    checkbox.addEventListener("change", function () {

        // 4. 체크 상태에 맞춰 취소선 긋거나 지우기
        // checkbox.nextElementSibling : 체크박스 바로 다음에 있는 태그 → <span>
        // classList                   : 그 span이 가진 class 목록
        // toggle("done", 조건)        : 조건이 true면 "done"을 붙이고, false면 떼기
        // checkbox.checked            : 체크되어 있으면 true, 아니면 false
        // → "done"이 붙으면 CSS의 .done이 적용되어 취소선이 생김
        checkbox.nextElementSibling.classList.toggle("done", checkbox.checked);
    
        // 체크된 개수 세기
        const doneCount = document.querySelectorAll(".target:checked").length;

        // 모두 체크되면 팝업 띄우기
        if (doneCount === checkboxes.length) {
            alert("모두 달성!");
        }
    
    });
});
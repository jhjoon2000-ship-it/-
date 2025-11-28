// 페이지 로드 시 저장된 데이터 불러오기
window.onload = function () {
    loadIncome();
    loadExpenses();
    updateResults();
};

// 월급 저장
function saveIncome() {
    // 입력값을 숫자로 변환해 저장 (빈칸이면 0)
    let raw = document.getElementById("incomeInput").value;
    let income = Number(raw) || 0;
    localStorage.setItem("income", String(income));
    updateResults();
    alert("월급이 저장됐습니다!");
}

// 월급 불러오기
function loadIncome() {
    let income = localStorage.getItem("income");
    if (income !== null) {
        document.getElementById("incomeInput").value = income;
    } else {
        document.getElementById("incomeInput").value = "";
    }
}

// 지출 추가
function addExpense() {
    let name = document.getElementById("expenseName").value.trim();
    let amountRaw = document.getElementById("expenseAmount").value;
    let amount = Number(amountRaw);

    if (name === "" || !amount || amount <= 0) {
        alert("지출명과 올바른 금액(0보다 큰 수)을 입력하세요.");
        return;
    }

    // 기존 지출 배열 불러오기
    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

    // 새 지출 추가
    expenses.push({ name, amount });

    // 저장
    localStorage.setItem("expenses", JSON.stringify(expenses));

    // 화면 업데이트
    loadExpenses();
    updateResults();

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
}

// 지출 목록 불러오기
function loadExpenses() {
    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
    let list = document.getElementById("expenseList");
    list.innerHTML = "";

    expenses.forEach((item, index) => {
        let li = document.createElement("li");
        li.textContent = `${item.name}: ${item.amount}원 `;

        // 삭제 버튼 추가 (선택사항, 테스트에 도움됨)
        let delBtn = document.createElement("button");
        delBtn.textContent = "삭제";
        delBtn.style.marginLeft = "8px";
        delBtn.onclick = function () { removeExpense(index); };
        li.appendChild(delBtn);

        list.appendChild(li);
    });
}

// 지출 삭제 함수 (인덱스로 삭제)
function removeExpense(idx) {
    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
    if (idx >= 0 && idx < expenses.length) {
        expenses.splice(idx, 1);
        localStorage.setItem("expenses", JSON.stringify(expenses));
        loadExpenses();
        updateResults();
    }
}

// 총합 계산
function updateResults() {
    // 숫자 형태로 안전하게 읽기
    let income = Number(localStorage.getItem("income"));
    if (!income || isNaN(income)) income = 0;

    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

    // 총 지출 계산 (숫자 합계)
    let totalExpense = expenses.reduce((sum, item) => {
        let amt = Number(item.amount) || 0;
        return sum + amt;
    }, 0);

    // 남는 돈 계산 (정확히 income - totalExpense)
    let remaining = income - totalExpense;

    // 화면에 표시 (음수도 그대로 보여줌)
    document.getElementById("totalExpense").textContent = totalExpense;
    document.getElementById("remainingMoney").textContent = remaining;

    // (디버그용) 콘솔에 값 찍어보기
    console.log("DEBUG updateResults:", { income, totalExpense, remaining });
}

const lunchData = {
    requested: false,
    menu: [
        "백미밥",
        "어묵잔치국수",
        "계란말이",
        "치킨너겟",
        "무말랭이",
        "배추김치"
    ],
    requestPageUrl: "#"
};

function formatTodayKorean(date) {
    const weekNames = ["일", "월", "화", "수", "목", "금", "토"];
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const week = weekNames[date.getDay()];
    return `${month}/${day}(${week})`;
}

function getTodayWindowStatus(requested) {
    const now = new Date();
    const start = new Date();
    const end = new Date();

    start.setHours(8, 0, 0, 0);
    end.setHours(8, 50, 0, 0);

    if (requested) {
        return {
            text: "신청 완료",
            className: "status-requested"
        };
    }

    if (now < start) {
        return {
            text: "신청 시간 전",
            className: "status-before"
        };
    }

    if (now >= start && now <= end) {
        return {
            text: "신청 가능",
            className: "status-open"
        };
    }

    return {
        text: "신청 마감",
        className: "status-closed"
    };
}

function updateCountdown(requested) {
    const el = document.getElementById("countdownText");
    const now = new Date();
    const start = new Date();
    const end = new Date();

    start.setHours(8, 0, 0, 0);
    end.setHours(8, 50, 0, 0);

    if (requested) {
        el.textContent = "오늘 점심 신청이 완료되었습니다.";
        return;
    }

    if (now < start) {
        const diff = start - now;
        el.textContent = `신청 시작까지 ${formatRemain(diff)} 남음`;
        return;
    }

    if (now >= start && now <= end) {
        const diff = end - now;
        el.textContent = `신청 마감까지 ${formatRemain(diff)} 남음`;
        return;
    }

    el.textContent = "오늘 신청 시간이 종료되었습니다.";
}

function formatRemain(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (hours > 0) {
        return `${hours}시간 ${minutes}분 ${seconds}초`;
    }

    return `${minutes}분 ${seconds}초`;
}

function renderMenu(menu) {
    const menuList = document.getElementById("menuList");
    menuList.innerHTML = menu.map((item, index) => `
        <li class="menu-item">
          <span class="menu-number">${index + 1}</span>
          <span class="menu-text">${item}</span>
        </li>
      `).join("");
}

function renderCard() {
    document.getElementById("todayDate").textContent = formatTodayKorean(new Date());

    const badge = document.getElementById("statusBadge");
    const status = getTodayWindowStatus(lunchData.requested);
    badge.className = `status-badge ${status.className}`;
    badge.textContent = status.text;

    renderMenu(lunchData.menu);
    updateCountdown(lunchData.requested);
}

function goToLunchPage() {
    window.location.href = lunchData.requestPageUrl;
}

renderCard();

setInterval(() => {
    const status = getTodayWindowStatus(lunchData.requested);
    const badge = document.getElementById("statusBadge");
    badge.className = `status-badge ${status.className}`;
    badge.textContent = status.text;
    updateCountdown(lunchData.requested);
}, 1000);
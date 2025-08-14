document.addEventListener('DOMContentLoaded', function() {
    const generateBtn = document.getElementById('generateBtn');
    const numSetsInput = document.getElementById('numSets');
    const resultsDiv = document.getElementById('results');

    // 로또 번호 생성 함수
    function generateLottoNumbers() {
        const numbers = [];
        
        // 1부터 45까지의 숫자 중에서 6개를 무작위로 선택
        while (numbers.length < 6) {
            const randomNum = Math.floor(Math.random() * 45) + 1;
            if (!numbers.includes(randomNum)) {
                numbers.push(randomNum);
            }
        }
        
        // 오름차순 정렬
        numbers.sort((a, b) => a - b);
        
        // 보너스 번호 생성 (기존 6개 번호와 다른 번호)
        let bonusNumber;
        do {
            bonusNumber = Math.floor(Math.random() * 45) + 1;
        } while (numbers.includes(bonusNumber));
        
        return {
            numbers: numbers,
            bonus: bonusNumber
        };
    }

    // 로또 번호 세트를 HTML로 렌더링
    function renderLottoSet(set, index) {
        const setDiv = document.createElement('div');
        setDiv.className = 'lotto-set';
        
        const title = document.createElement('h3');
        title.textContent = `${index + 1}번째 세트`;
        
        const numbersDiv = document.createElement('div');
        numbersDiv.className = 'lotto-numbers';
        
        // 6개의 메인 번호
        set.numbers.forEach(num => {
            const numSpan = document.createElement('span');
            numSpan.className = 'lotto-number';
            numSpan.textContent = num;
            numbersDiv.appendChild(numSpan);
        });
        
        // 보너스 번호
        const bonusSpan = document.createElement('span');
        bonusSpan.className = 'lotto-number bonus';
        bonusSpan.textContent = set.bonus;
        numbersDiv.appendChild(bonusSpan);
        
        setDiv.appendChild(title);
        setDiv.appendChild(numbersDiv);
        
        return setDiv;
    }

    // 번호 생성 버튼 클릭 이벤트
    generateBtn.addEventListener('click', function() {
        const numSets = parseInt(numSetsInput.value);
        
        if (numSets < 1 || numSets > 10) {
            alert('1부터 10까지의 숫자를 입력해주세요.');
            return;
        }
        
        // 기존 결과 초기화
        resultsDiv.innerHTML = '';
        
        // 지정된 수만큼 로또 번호 세트 생성
        for (let i = 0; i < numSets; i++) {
            const lottoSet = generateLottoNumbers();
            const renderedSet = renderLottoSet(lottoSet, i);
            resultsDiv.appendChild(renderedSet);
        }
        
        // 애니메이션 효과
        const sets = resultsDiv.querySelectorAll('.lotto-set');
        sets.forEach((set, index) => {
            set.style.opacity = '0';
            set.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                set.style.transition = 'opacity 0.5s, transform 0.5s';
                set.style.opacity = '1';
                set.style.transform = 'translateY(0)';
            }, index * 100);
        });
    });

    // Enter 키 입력 시 번호 생성
    numSetsInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            generateBtn.click();
        }
    });

    // 페이지 로드 시 기본 번호 생성
    generateBtn.click();
});

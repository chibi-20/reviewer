document.addEventListener('DOMContentLoaded', function() {
    // Tab switching functionality
    const tabButtons = document.querySelectorAll('.tab-button');
    const moduleContents = document.querySelectorAll('.module-content');

    // Initialize - show first module
    moduleContents[0].classList.add('active');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            moduleContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            const moduleId = button.getAttribute('data-tab');
            document.getElementById(moduleId).classList.add('active');

            // Scroll to top of content
            window.scrollTo({
                top: document.querySelector('.tab-content').offsetTop - 100,
                behavior: 'smooth'
            });
        });
    });

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Add animation on scroll for dimension cards
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.dimension-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
        observer.observe(card);
    });
});

// Assessment Data
const assessmentData = {
    module1: {
        title: "Assessment: Module 1 - Globalisasyon",
        questions: [
            {
                question: "1. Ano ang pangunahing kahulugan ng globalisasyon ayon kay Ritzer (2011)?",
                choices: [
                    "A. Pagpapalaganap ng relihiyon sa iba't ibang bansa",
                    "B. Proseso ng mabilisang pagdaloy ng mga tao, bagay, impormasyon, at produkto sa iba't ibang direksiyon",
                    "C. Pagpapalawak ng teritoryo ng mga makapangyarihang bansa",
                    "D. Pagpapalitan ng kultura sa pagitan ng mga mamamayan"
                ],
                correct: 1
            },
            {
                question: "2. Ayon kay Thomas Friedman, ang globalisasyon ay higit na ___.",
                choices: [
                    "A. Mabagal, magastos, at mababaw",
                    "B. Malawak, mabilis, mura, at malalim",
                    "C. Magulo at mahirap unawain",
                    "D. Lokal at mabagal ang pag-usad"
                ],
                correct: 1
            },
            {
                question: "3. Alin sa mga sumusunod ang multinational company (MNC)?",
                choices: [
                    "A. Shell",
                    "B. Accenture",
                    "C. TELUS International Phils.",
                    "D. McDonald's"
                ],
                correct: 3
            },
            {
                question: "4. Ano ang layunin ng outsourcing?",
                choices: [
                    "A. Mapalitan ang mga lokal na manggagawa",
                    "B. Mapagaan ang gawain ng isang kompanya at mapagtuunan ng pansin ang mahahalagang operasyon",
                    "C. Pahintuin ang pag-angkat ng produkto",
                    "D. Iwasan ang pagbabayad ng buwis sa ibang bansa"
                ],
                correct: 1
            },
            {
                question: "5. Ang Pilipinas ay kilala sa offshore outsourcing dahil sa pagdami ng ___.",
                choices: [
                    "A. Restawran at kainan",
                    "B. Call centers o BPO companies",
                    "C. Mga pabrika ng sasakyan",
                    "D. Dayuhang bangko"
                ],
                correct: 1
            },
            {
                question: "6. Alin sa mga sumusunod ang halimbawa ng globalisasyong teknolohikal at sosyo-kultural?",
                choices: [
                    "A. Paglaganap ng K-pop at Korean drama sa Pilipinas",
                    "B. Pagbabago ng batas sa mga karapatan ng manggagawa",
                    "C. Pagsapi ng bansa sa United Nations",
                    "D. Pagbaba ng presyo ng langis sa pandaigdigang merkado"
                ],
                correct: 0
            },
            {
                question: "7. Ano ang pangunahing manipestasyon ng globalisasyon sa Pilipinas ayon sa modyul?",
                choices: [
                    "A. Pagdami ng mga restawran",
                    "B. Pangingibang-bayan ng mga OFW",
                    "C. Pag-usbong ng mga makabagong relihiyon",
                    "D. Pagtaas ng presyo ng bilihin"
                ],
                correct: 1
            },
            {
                question: "8. Ayon sa pananaw ni Nayan Chanda (2007), saan nakaugat ang globalisasyon?",
                choices: [
                    "A. Sa kagustuhan ng tao na manakop",
                    "B. Sa paghahangad ng tao ng maayos na pamumuhay",
                    "C. Sa kasakiman ng mga makapangyarihang bansa",
                    "D. Sa pagnanais ng mga bansa na lumaban sa digmaan"
                ],
                correct: 1
            },
            {
                question: "9. Alin sa mga sumusunod ang epekto ng mga multinational at transnational corporations sa ekonomiya ng bansa?",
                choices: [
                    "A. Pagbaba ng kompetisyon sa pamilihan",
                    "B. Pagkakaroon ng mas kaunting trabaho",
                    "C. Pagdami ng produktong mapagpipilian at trabaho",
                    "D. Pagtaas ng presyo ng lokal na produkto"
                ],
                correct: 2
            },
            {
                question: "10. Ano ang tinatawag na \"Iron Curtain\" na bumagsak noong 1991?",
                choices: [
                    "A. Isang pisikal na pader sa pagitan ng Germany at France",
                    "B. Isang kathang-isip na harang sa pagitan ng mga bansang komunista at di-komunista sa Europa",
                    "C. Isang kasunduan sa pagitan ng Russia at United States",
                    "D. Isang alyansang militar laban sa terorismo"
                ],
                correct: 1
            }
        ]
    },
    module2: {
        title: "Assessment: Module 2 - Globalisasyon at ang mga Isyu sa Paggawa",
        questions: [
            {
                question: "1. Ano ang pangunahing dulot ng globalisasyon sa mga manggagawang Pilipino?",
                choices: [
                    "A. Pagtaas ng sahod at benepisyo",
                    "B. Pagdami ng lokal na produkto",
                    "C. Pagkakaroon ng iba't ibang isyu sa paggawa",
                    "D. Pagbaba ng kompetisyon sa mga kompanya"
                ],
                correct: 2
            },
            {
                question: "2. Alin sa mga sumusunod ang halimbawa ng isyu sa paggawa sa Pilipinas?",
                choices: [
                    "A. Mataas na kalidad ng paggawa",
                    "B. Mababang pasahod at kontraktuwalisasyon",
                    "C. Paglago ng lokal na industriya",
                    "D. Libreng edukasyon sa manggagawa"
                ],
                correct: 1
            },
            {
                question: "3. Ano ang layunin ng World Trade Organization (WTO)?",
                choices: [
                    "A. Ipagbawal ang pagpasok ng mga dayuhan sa bansa",
                    "B. Magtakda ng pandaigdigang pamantayan sa paggawa",
                    "C. Magpababa ng sahod ng mga manggagawa",
                    "D. Magpatigil ng kalakalan sa ibang bansa"
                ],
                correct: 1
            },
            {
                question: "4. Ayon sa DepEd (2012), alin sa mga kasanayan ang kailangan upang maging globally competitive ang mga mag-aaral?",
                choices: [
                    "A. Sports and entertainment skills",
                    "B. Media and technology skills",
                    "C. Domestic and household skills",
                    "D. Political leadership skills"
                ],
                correct: 1
            },
            {
                question: "5. Ano ang pangunahing layunin ng pagdaragdag ng dalawang taon sa K to 12 curriculum?",
                choices: [
                    "A. Dagdag pahinga ng mga mag-aaral",
                    "B. Paghahanda sa global standard na paggawa",
                    "C. Pagpapadali ng pagtatrabaho sa ibang bansa",
                    "D. Pagpapatupad ng libreng kolehiyo"
                ],
                correct: 1
            },
            {
                question: "6. Aling sektor ang lubos na naapektuhan ng pagpasok ng mga Transnational Corporations (TNCs)?",
                choices: [
                    "A. Sektor ng Agrikultura",
                    "B. Sektor ng Industriya",
                    "C. Sektor ng Serbisyo",
                    "D. Sektor ng Pamahalaan"
                ],
                correct: 1
            },
            {
                question: "7. Ano ang pangunahing problema ng mga magsasaka sa ilalim ng globalisasyon?",
                choices: [
                    "A. Kakulangan ng lupaing pansakahan",
                    "B. Mababang presyo ng lokal na produkto kumpara sa imported goods",
                    "C. Labis na suporta ng pamahalaan",
                    "D. Pagtaas ng bilang ng manggagawa sa agrikultura"
                ],
                correct: 1
            },
            {
                question: "8. Sa anong sektor kabilang ang mga manggagawa sa BPO, turismo, at edukasyon?",
                choices: [
                    "A. Sektor ng Serbisyo",
                    "B. Sektor ng Industriya",
                    "C. Sektor ng Agrikultura",
                    "D. Sektor ng Produksiyon"
                ],
                correct: 0
            },
            {
                question: "9. Ano ang tawag sa kaayusan sa paggawa kung saan ang kompanya ay kumokontrata ng ahensiya para sa trabaho?",
                choices: [
                    "A. Job-mismatch",
                    "B. Subcontracting scheme",
                    "C. Liberalization",
                    "D. Industrialization"
                ],
                correct: 1
            },
            {
                question: "10. Sa labor-only contracting, ano ang katangian ng subcontractor?",
                choices: [
                    "A. May sapat na puhunan at kagamitan",
                    "B. Walang sapat na puhunan at direktang nakikialam sa trabaho",
                    "C. Gumagawa lamang ng mga managerial task",
                    "D. May permanenteng kontrata sa gobyerno"
                ],
                correct: 1
            }
        ]
    },
    module3: {
        title: "Assessment: Module 3 - Migrasyon",
        questions: [
            {
                question: "1. Ano ang tinutukoy sa proseso ng pag-alis o paglipat mula sa isang lugar patungo sa iba, maaaring pansamantala o permanente?",
                choices: [
                    "A. Globalisasyon",
                    "B. Migrasyon",
                    "C. Urbanisasyon",
                    "D. Emansipasyon"
                ],
                correct: 1
            },
            {
                question: "2. Ano ang tawag sa migrasyon na nagaganap sa loob lamang ng bansa?",
                choices: [
                    "A. Panlabas na migrasyon",
                    "B. Pansamantalang migrasyon",
                    "C. Panloob na migrasyon",
                    "D. Internasyonal na migrasyon"
                ],
                correct: 2
            },
            {
                question: "3. Ang mga Pilipinong nagtatrabaho sa ibayong-dagat ay kilala bilang:",
                choices: [
                    "A. Migrants",
                    "B. Immigrants",
                    "C. OFW o Overseas Filipino Workers",
                    "D. Nomads"
                ],
                correct: 2
            },
            {
                question: "4. Alin sa mga sumusunod ang HINDI kabilang sa mga push factor ng migrasyon?",
                choices: [
                    "A. Paglayo sa kalamidad",
                    "B. Paghahanap ng payapa at ligtas na tirahan",
                    "C. Pag-aaral sa ibang bansa",
                    "D. Pagnanais na makaahon sa kahirapan"
                ],
                correct: 2
            },
            {
                question: "5. Ano ang tawag sa migrasyon kung saan ang tao ay lumilipat sa ibang bansa upang doon na manirahan o magtrabaho?",
                choices: [
                    "A. Lokal na migrasyon",
                    "B. Panlabas na migrasyon",
                    "C. Internasyonal na pamumuhay",
                    "D. Permanenteng migrasyon"
                ],
                correct: 1
            },
            {
                question: "6. Ang mga salik na nag-uudyok sa tao na umalis sa kanyang lugar dahil sa mga negatibong kalagayan ay tinatawag na:",
                choices: [
                    "A. Pull factors",
                    "B. Push factors",
                    "C. Neutral factors",
                    "D. Natural factors"
                ],
                correct: 1
            },
            {
                question: "7. Ano ang tawag sa mga positibong salik na umaakit sa mga tao na lumipat sa isang lugar o bansa?",
                choices: [
                    "A. Pull factors",
                    "B. Push factors",
                    "C. Social factors",
                    "D. Economic factors"
                ],
                correct: 0
            },
            {
                question: "8. Sa konteksto ng migrasyon, alin sa mga sumusunod ang halimbawa ng pull factor?",
                choices: [
                    "A. Kalamidad at kaguluhan",
                    "B. Pagnanais na makaiwas sa kahirapan",
                    "C. Magandang oportunidad sa trabaho at mas mataas na kita",
                    "D. Paglikas mula sa digmaan"
                ],
                correct: 2
            },
            {
                question: "9. Ano ang tawag sa pansamantalang lumilipat sa ibang lugar upang magtrabaho o manirahan?",
                choices: [
                    "A. Migrant",
                    "B. Immigrant",
                    "C. Resident",
                    "D. Refugee"
                ],
                correct: 0
            },
            {
                question: "10. Ano ang tawag sa kabuuang bilang ng mga nandarayuhan na nananatili sa bansang nilipatan?",
                choices: [
                    "A. Flow",
                    "B. Stock figure",
                    "C. Net migration",
                    "D. Inflow"
                ],
                correct: 1
            }
        ]
    },
    module4: {
        title: "Assessment: Module 4 - Globalisasyon at mga Makabagong Isyu",
        questions: [
            {
                question: "1. Ano ang pangunahing mabuting epekto ng migrasyon sa mga Pilipinong manggagawa?",
                choices: [
                    "A. Pagkakaroon ng libreng pabahay sa ibang bansa",
                    "B. Malaking pasahod at tulong sa pamilya sa Pilipinas",
                    "C. Pagkakaroon ng libreng edukasyon sa anak",
                    "D. Pagbabawas ng populasyon sa bansa"
                ],
                correct: 1
            },
            {
                question: "2. Ano ang tawag sa perang ipinapadala ng mga OFW sa kanilang pamilya sa Pilipinas?",
                choices: [
                    "A. Remittance",
                    "B. Allowance",
                    "C. Pension",
                    "D. Donation"
                ],
                correct: 0
            },
            {
                question: "3. Alin sa mga sumusunod ang negatibong epekto ng migrasyon?",
                choices: [
                    "A. Pagtaas ng dolyar sa bansa",
                    "B. Pagkakaroon ng bagong karanasan sa ibang kultura",
                    "C. Pagiging biktima ng human trafficking",
                    "D. Pagpapalawak ng kaalaman sa globalisasyon"
                ],
                correct: 2
            },
            {
                question: "4. Ayon sa akda, ano ang isang hamon ng globalisasyon sa larangan ng kultura?",
                choices: [
                    "A. Pagpapalawak ng kalakalan",
                    "B. Pagkawala ng pambansang identidad",
                    "C. Pag-unlad ng teknolohiya",
                    "D. Pagbaba ng antas ng kahirapan"
                ],
                correct: 1
            },
            {
                question: "5. Ayon sa \"Pinangangambahan ang Mas Nagkakabaha-bahaging Daigdig,\" ano ang pangunahing ikinababahala ng globalisasyon sa ekonomiya?",
                choices: [
                    "A. Pagkakapantay-pantay ng lahat ng bansa",
                    "B. Pagkakaroon ng pantay na yaman",
                    "C. Paglawak ng agwat ng mayayaman at mahihirap",
                    "D. Pagbaba ng bilang ng manggagawa"
                ],
                correct: 2
            },
            {
                question: "6. Ano ang isa pang malaking suliranin na dulot ng globalisasyon ayon sa ikalawang artikulo?",
                choices: [
                    "A. Pagtaas ng kita sa mahihirap na bansa",
                    "B. Kawalang-katiyakan sa trabaho at kita",
                    "C. Pagbaba ng halaga ng dolyar",
                    "D. Pagkakaroon ng mas murang bilihin"
                ],
                correct: 1
            },
            {
                question: "7. Ano ang layunin ng Bologna Accord?",
                choices: [
                    "A. Iangat ang ekonomiya ng mga bansang kasapi",
                    "B. Iakma ang kurikulum upang madaling matanggap ang mga nagtapos sa ibang bansa",
                    "C. Itaas ang sahod ng mga guro sa Europa",
                    "D. Magpatupad ng libreng edukasyon sa kolehiyo"
                ],
                correct: 1
            },
            {
                question: "8. Ano ang nilalayon ng Washington Accord?",
                choices: [
                    "A. Pagpapareho ng pamantayan sa edukasyong inhenyeriya sa mga bansang kasapi",
                    "B. Pagpapalawak ng kurikulum sa larangan ng medisina",
                    "C. Pagpapababa ng gastos sa edukasyon",
                    "D. Pagbibigay ng scholarship sa mga Pilipinong mag-aaral"
                ],
                correct: 0
            },
            {
                question: "9. Bakit ipinatupad ang K to 12 Kurikulum sa Pilipinas?",
                choices: [
                    "A. Upang iayon ang sistema ng edukasyon sa pamantayan ng ibang bansa",
                    "B. Upang mapababa ang bilang ng mga mag-aaral",
                    "C. Upang paikliin ang taon ng pag-aaral",
                    "D. Upang maisulong ang libreng kolehiyo"
                ],
                correct: 0
            },
            {
                question: "10. Ano ang kabuuang mensaheng nais iparating ng Module 4?",
                choices: [
                    "A. Ang globalisasyon ay hadlang sa pag-unlad",
                    "B. Ang migrasyon ay pawang negatibo lamang",
                    "C. Ang globalisasyon at migrasyon ay may magkahalong pagkakataon at panganib",
                    "D. Ang mga Pilipino ay dapat umiwas sa pag-abroad"
                ],
                correct: 2
            }
        ]
    }
};

let currentModule = '';
let userAnswers = [];
let isReviewMode = false;

function openAssessment(moduleId) {
    currentModule = moduleId;
    userAnswers = [];
    isReviewMode = false;
    
    const modal = document.getElementById('assessmentModal');
    const assessment = assessmentData[moduleId];
    
    document.getElementById('modalTitle').textContent = assessment.title;
    
    let html = '<form id="assessmentForm">';
    assessment.questions.forEach((q, index) => {
        html += `
            <div class="question-card" data-question="${index}">
                <p class="question-text">${q.question}</p>
                <div class="choices">
                    ${q.choices.map((choice, i) => `
                        <label class="choice-label">
                            <input type="radio" name="q${index}" value="${i}" required>
                            <span class="choice-text">${choice}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `;
    });
    html += '<button type="submit" class="submit-button">Ipasa ang Sagot</button>';
    html += '</form>';
    
    document.getElementById('assessmentContent').innerHTML = html;
    document.getElementById('resultSection').style.display = 'none';
    
    document.getElementById('assessmentForm').addEventListener('submit', submitAssessment);
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function submitAssessment(e) {
    e.preventDefault();
    
    const assessment = assessmentData[currentModule];
    let score = 0;
    userAnswers = [];
    
    assessment.questions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected) {
            const answer = parseInt(selected.value);
            userAnswers.push(answer);
            if (answer === q.correct) {
                score++;
            }
        }
    });
    
    const percentage = Math.round((score / assessment.questions.length) * 100);
    
    document.getElementById('scoreDisplay').textContent = `${score} / ${assessment.questions.length}`;
    document.getElementById('percentageDisplay').textContent = `${percentage}%`;
    
    let feedback = '';
    if (percentage >= 90) {
        feedback = '<p class="excellent">🎉 Excellent! Napakahusay mo!</p>';
    } else if (percentage >= 75) {
        feedback = '<p class="good">👍 Very Good! Magaling ka!</p>';
    } else if (percentage >= 60) {
        feedback = '<p class="pass">✓ Passed. Maaari pang magpahusay.</p>';
    } else {
        feedback = '<p class="needs-improvement">📚 Kailangan pang mag-aral. Subukan muli!</p>';
    }
    
    document.getElementById('feedback').innerHTML = feedback;
    document.getElementById('assessmentContent').style.display = 'none';
    document.getElementById('resultSection').style.display = 'block';
}

function retryAssessment() {
    document.getElementById('assessmentContent').style.display = 'block';
    document.getElementById('resultSection').style.display = 'none';
    openAssessment(currentModule);
}

function reviewAnswers() {
    isReviewMode = true;
    const assessment = assessmentData[currentModule];
    
    let html = '<div class="review-container">';
    assessment.questions.forEach((q, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === q.correct;
        
        html += `
            <div class="question-card review-mode ${isCorrect ? 'correct-answer' : 'wrong-answer'}">
                <p class="question-text">${q.question}</p>
                <div class="choices">
                    ${q.choices.map((choice, i) => {
                        let className = 'choice-label';
                        let icon = '';
                        
                        if (i === q.correct) {
                            className += ' correct-choice';
                            icon = ' ✓';
                        }
                        if (i === userAnswer && userAnswer !== q.correct) {
                            className += ' wrong-choice';
                            icon = ' ✗';
                        }
                        
                        return `
                            <label class="${className}">
                                <input type="radio" disabled ${i === userAnswer ? 'checked' : ''}>
                                <span class="choice-text">${choice}${icon}</span>
                            </label>
                        `;
                    }).join('')}
                </div>
                ${!isCorrect ? `<p class="correct-answer-note">Tamang sagot: ${q.choices[q.correct]}</p>` : ''}
            </div>
        `;
    });
    html += '<button class="back-button" onclick="backToResults()">Bumalik sa Resulta</button>';
    html += '</div>';
    
    document.getElementById('assessmentContent').innerHTML = html;
    document.getElementById('assessmentContent').style.display = 'block';
    document.getElementById('resultSection').style.display = 'none';
}

function backToResults() {
    document.getElementById('assessmentContent').style.display = 'none';
    document.getElementById('resultSection').style.display = 'block';
}

function closeAssessment() {
    const modal = document.getElementById('assessmentModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    userAnswers = [];
    isReviewMode = false;
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('assessmentModal');
    if (event.target === modal) {
        closeAssessment();
    }
}

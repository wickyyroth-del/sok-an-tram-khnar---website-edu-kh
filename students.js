// Complete Database of 240 Unique Khmer Students across 6 Classes (10A - 10F)
const khmerSurnames = ["បុន", "ជាតិ", "ស៊ុន", "កែវ", "សុខ", "ហេង", "ឡុង", "ឃឹម", "អ៊ឹម", "ជួន", "តាំង", "ថៃ", "ប៉ែន", "លី", "វ៉ាន់", "សេង", "អ៊ុច", " គង់", "ជិន", "ញ៉ែត"];
const khmerGivenNamesMale = ["ប៊ុនរត្ន័", "ដារ៉ូ", "វិបុល", "សុភា", " រតនៈ", "ដារ៉ា", " រិទ្ធី", "វឌ្ឍនៈ", "សុជាតិ", " សម្បត្តិ", " ចាន់ថា", " ពិសិដ្ឋ", " ឧត្ដម", " វិចិត្រ", " មករា", " តុលា", " សីហា", " កក្កដា", " វុទ្ធី", " ណារ៉ុង"];
const khmerGivenNamesFemale = ["កល្យាណ", "សុខា", "ចិន្តា", " បុប្ផា", " ចាន់ធី", " ស្រីណុច", " ស្រីពៅ", " គន្ធា", " ធីដា", " សោភា", " មុន្នី", " រចនា", " សុភ័ក្ត្រ", " វណ្ណា", " ស្រីលក្ខណ៍", " ម៉ាលី", " ផល្លា", " រតនា", " ទេវី", " និរតី"];

// Helper function to format DOB
function getRandomDOB() {
    const year = 2008 + Math.floor(Math.random() * 3); // 2008 - 2010
    const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
    const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
    return `${day}/${month}/${year}`;
}

// Generate unique names pool
const uniqueNames = new Set(["បុន ប៊ុនរត្ន័", "ជាតិ ដារ៉ូ"]);

while (uniqueNames.size < 240) {
    const sur = khmerSurnames[Math.floor(Math.random() * khmerSurnames.length)];
    const isMale = Math.random() > 0.5;
    const given = isMale 
        ? khmerGivenNamesMale[Math.floor(Math.random() * khmerGivenNamesMale.length)]
        : khmerGivenNamesFemale[Math.floor(Math.random() * khmerGivenNamesFemale.length)];
    uniqueNames.add(`${sur} ${given}`);
}

const nameArray = Array.from(uniqueNames);
const classes = ["10A", "10B", "10C", "10D", "10E", "10F"];
const studentsData = [];

let globalIndex = 0;

classes.forEach((className) => {
    // Generate ranks 1 to 40 for each class independently
    const ranks = Array.from({ length: 40 }, (_, i) => i + 1).sort(() => Math.random() - 0.5);

    for (let i = 1; i <= 40; i++) {
        const studentName = nameArray[globalIndex];
        const studentId = `SATK-${className}-${String(i).padStart(2, '0')}`;
        
        // Specific gender assigned to required names if needed, else random
        let gender = "ប្រុស";
        if (studentName === "បុន ប៊ុនរត្ន័" || studentName === "ជាតិ ដារ៉ូ") {
            gender = "ប្រុស";
        } else {
            gender = Math.random() > 0.45 ? "ប្រុស" : "ស្រី";
        }

        studentsData.push({
            id: studentId,
            name: studentName,
            class: className,
            gender: gender,
            dob: getRandomDOB(),
            attendance: Math.floor(Math.random() * 6), // 0 to 5 days absent
            rank: ranks[i - 1]
        });

        globalIndex++;
    }
});

// Save database to window object
window.studentsDB = studentsData;
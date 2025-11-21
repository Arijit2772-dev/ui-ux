// ========================================
// Exercise 1: Simple Calculator
// ========================================
function calculate() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const resultDiv = document.getElementById('calc-result');

    // Validate inputs
    if (isNaN(num1) || isNaN(num2)) {
        resultDiv.innerHTML = '<p class="error">Please enter valid numbers!</p>';
        return;
    }

    // Perform calculations
    const sum = num1 + num2;
    const difference = num1 - num2;
    const product = num1 * num2;
    const quotient = num2 !== 0 ? (num1 / num2).toFixed(2) : 'Cannot divide by zero';

    // Display results
    resultDiv.innerHTML = `
        <h3>Results:</h3>
        <p><strong>Sum:</strong> ${num1} + ${num2} = ${sum}</p>
        <p><strong>Difference:</strong> ${num1} - ${num2} = ${difference}</p>
        <p><strong>Product:</strong> ${num1} × ${num2} = ${product}</p>
        <p><strong>Quotient:</strong> ${num1} ÷ ${num2} = ${quotient}</p>
    `;
}

// ========================================
// Exercise 2: Array Operations
// ========================================
function arrayOperations() {
    const numbers = [45, 12, 78, 23, 67];
    const resultDiv = document.getElementById('array-result');

    // Find largest number
    const largest = Math.max(...numbers);

    // Find smallest number
    const smallest = Math.min(...numbers);

    // Sort in ascending order
    const ascending = [...numbers].sort((a, b) => a - b);

    // Sort in descending order
    const descending = [...numbers].sort((a, b) => b - a);

    // Display results
    resultDiv.innerHTML = `
        <h3>Results:</h3>
        <p><strong>Original Array:</strong> [${numbers.join(', ')}]</p>
        <p><strong>Largest Number:</strong> ${largest}</p>
        <p><strong>Smallest Number:</strong> ${smallest}</p>
        <p><strong>Ascending Order:</strong> [${ascending.join(', ')}]</p>
        <p><strong>Descending Order:</strong> [${descending.join(', ')}]</p>
    `;
}

// ========================================
// Exercise 3: Form Validation
// ========================================
function validateForm(event) {
    event.preventDefault();

    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const age = document.getElementById('age').value;

    // Get error elements
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const ageError = document.getElementById('age-error');
    const resultDiv = document.getElementById('form-result');

    // Clear previous errors
    nameError.textContent = '';
    emailError.textContent = '';
    ageError.textContent = '';
    resultDiv.innerHTML = '';

    let isValid = true;

    // Validate name (not empty)
    if (name === '') {
        nameError.textContent = 'Name field cannot be empty!';
        isValid = false;
    }

    // Validate email (correct format)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        emailError.textContent = 'Please enter a valid email address!';
        isValid = false;
    }

    // Validate age (between 18 and 100)
    const ageNum = parseInt(age);
    if (isNaN(ageNum) || ageNum < 18 || ageNum > 100) {
        ageError.textContent = 'Age must be a number between 18 and 100!';
        isValid = false;
    }

    // If all validations pass
    if (isValid) {
        resultDiv.innerHTML = `
            <p class="success-msg">✓ Form submitted successfully!</p>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Age:</strong> ${ageNum}</p>
        `;
        // Reset form
        document.getElementById('validationForm').reset();
    }
}

// ========================================
// Exercise 4: Student Object Operations
// ========================================
function studentOperations() {
    // Create student object
    const student = {
        name: 'Alice Johnson',
        age: 20,
        grades: {
            math: 85,
            science: 92,
            english: 88
        }
    };

    const resultDiv = document.getElementById('student-result');

    // Display initial student information
    let output = '<h3>Initial Student Information:</h3>';
    output += `<p><strong>Name:</strong> ${student.name}</p>`;
    output += `<p><strong>Age:</strong> ${student.age}</p>`;
    output += `<p><strong>Grades:</strong></p>`;
    output += `<ul>`;
    output += `<li>Math: ${student.grades.math}</li>`;
    output += `<li>Science: ${student.grades.science}</li>`;
    output += `<li>English: ${student.grades.english}</li>`;
    output += `</ul>`;

    // Add new property 'class'
    student.class = '10th Grade';
    output += `<h3>After Adding 'class' Property:</h3>`;
    output += `<p><strong>Class:</strong> ${student.class}</p>`;

    // Update student's grade
    student.grades.math = 95;
    output += `<h3>After Updating Math Grade:</h3>`;
    output += `<p><strong>New Math Grade:</strong> ${student.grades.math}</p>`;

    // Display all student information
    output += `<h3>Complete Student Information:</h3>`;
    output += `<pre>${JSON.stringify(student, null, 2)}</pre>`;

    resultDiv.innerHTML = output;
}

// ========================================
// Exercise 5: Array Methods
// ========================================
function arrayMethods() {
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const resultDiv = document.getElementById('methods-result');

    // Step 1: Remove all odd numbers using filter()
    const evenNumbers = numbers.filter(num => num % 2 === 0);

    // Step 2: Multiply the remaining numbers by 2 using map()
    const multiplied = evenNumbers.map(num => num * 2);

    // Step 3: Find the sum using reduce()
    const sum = multiplied.reduce((acc, curr) => acc + curr, 0);

    // Display results
    resultDiv.innerHTML = `
        <h3>Step-by-Step Process:</h3>
        <p><strong>Original Array:</strong> [${numbers.join(', ')}]</p>

        <p><strong>Step 1 - Filter (Remove odd numbers):</strong></p>
        <p>Even numbers only: [${evenNumbers.join(', ')}]</p>

        <p><strong>Step 2 - Map (Multiply by 2):</strong></p>
        <p>Multiplied values: [${multiplied.join(', ')}]</p>

        <p><strong>Step 3 - Reduce (Find sum):</strong></p>
        <p class="highlight">Final Sum: ${sum}</p>

        <h3>Complete Code:</h3>
        <pre>
const numbers = [${numbers.join(', ')}];

const result = numbers
    .filter(num => num % 2 === 0)    // Keep even numbers
    .map(num => num * 2)              // Multiply by 2
    .reduce((acc, curr) => acc + curr, 0);  // Sum all

// Result: ${sum}
        </pre>
    `;
}

// ========================================
// Additional Utility Functions
// ========================================

// Function to clear all results
function clearAllResults() {
    const resultDivs = document.querySelectorAll('.result');
    resultDivs.forEach(div => div.innerHTML = '');
}

// Add event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('JavaScript Assignment 5 - All exercises loaded!');

    // You can add more initialization code here if needed

    // Example: Add real-time validation to form inputs
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const ageInput = document.getElementById('age');

    if (nameInput) {
        nameInput.addEventListener('input', function() {
            const nameError = document.getElementById('name-error');
            if (this.value.trim() === '') {
                nameError.textContent = 'Name is required';
            } else {
                nameError.textContent = '';
            }
        });
    }

    if (emailInput) {
        emailInput.addEventListener('input', function() {
            const emailError = document.getElementById('email-error');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(this.value)) {
                emailError.textContent = 'Invalid email format';
            } else {
                emailError.textContent = '';
            }
        });
    }

    if (ageInput) {
        ageInput.addEventListener('input', function() {
            const ageError = document.getElementById('age-error');
            const ageNum = parseInt(this.value);
            if (isNaN(ageNum) || ageNum < 18 || ageNum > 100) {
                ageError.textContent = 'Age must be between 18 and 100';
            } else {
                ageError.textContent = '';
            }
        });
    }
});

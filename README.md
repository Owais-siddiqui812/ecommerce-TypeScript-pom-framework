# 🛒 E-commerce Playwright POM Framework (TypeScript)

A scalable and maintainable **E-commerce Test Automation Framework** built using **Playwright with TypeScript** following the **Page Object Model (POM)** design pattern.

---

## 📌 Features

* ✅ Playwright Test Runner with TypeScript
* ✅ Page Object Model (POM) structure
* ✅ Data-driven testing (JSON support)
* ✅ Cross-browser testing (Chromium, Firefox, WebKit)
* ✅ Reusable components & utilities
* ✅ Parallel execution support
* ✅ Clean reporting (HTML Reports)
* ✅ Easy CI/CD integration

---

## 📁 Project Structure

```
ecommerce-TypeScript-pom-framework/
│
├── tests/                # Test cases
├── pages/                # Page Object classes
├── utils/                # Utility files (test data, helpers)
├── fixtures/             # Custom fixtures (if any)
├── playwright.config.ts  # Playwright configuration
├── package.json
└── README.md
```

---

## ⚙️ Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/ecommerce-TypeScript-pom-framework.git
cd ecommerce-TypeScript-pom-framework
```

2. Install dependencies:

```bash
npm install
```

3. Install Playwright browsers:

```bash
npx playwright install
```

---

## ▶️ Running Tests

### Run all tests

```bash
npx playwright test
```

### Run tests on specific browser

```bash
npx playwright test --project=chromium
```

### Run headed mode

```bash
npx playwright test --headed
```

### Run specific test file

```bash
npx playwright test tests/login.spec.ts
```

---

## 📊 Reports

After execution, view HTML report:

```bash
npx playwright show-report
```

---

## 🧪 Example Test (Login)

```ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('User Login Test', async ({ page }) => {
  const login = new LoginPage(page);

  await login.navigate();
  await login.login('testuser@gmail.com', 'password123');

  await expect(page).toHaveURL(/account/);
});
```

---

## 🧱 Page Object Example

```ts
export class LoginPage {
  constructor(private page) {}

  async navigate() {
    await this.page.goto('https://example.com/login');
  }

  async login(username: string, password: string) {
    await this.page.fill('#email', username);
    await this.page.fill('#password', password);
    await this.page.click('#loginBtn');
  }
}
```

---

## 📦 Data-Driven Testing (JSON)

Example JSON:

```json
{
  "users": [
    { "username": "user1@gmail.com", "password": "pass1" },
    { "username": "user2@gmail.com", "password": "pass2" }
  ]
}
```

---

## 🚀 Best Practices Used

* Separation of concerns using POM
* Reusable locators and methods
* Test data externalization
* Meaningful test naming & tagging
* Async/await for stability

---

## 🔧 Scripts (Optional)

Add in `package.json`:

```json
"scripts": {
  "test": "playwright test",
  "test:headed": "playwright test --headed",
  "test:chrome": "playwright test --project=chromium",
  "report": "playwright show-report"
}
```

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork this repo and submit a PR.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Owais Siddiqui**

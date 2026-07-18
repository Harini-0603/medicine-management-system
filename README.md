# Medicine Management System

A full-stack CRUD web app to manage a pharmacy's medicine inventory: add, edit, delete,
search, and track stock levels / expiry dates.

**Stack**
- Frontend: HTML, CSS, JavaScript (vanilla, no framework)
- Backend: Java Spring Boot (REST API)
- Database: MySQL

## Project structure

```
medicine-management-system/
├── backend/          Spring Boot REST API
│   ├── pom.xml
│   └── src/main/java/com/mms/medicinemanagement/
│       ├── model/Medicine.java
│       ├── repository/MedicineRepository.java
│       ├── service/MedicineService.java
│       ├── controller/MedicineController.java
│       └── config/CorsConfig.java
├── frontend/         Static HTML/CSS/JS client
│   ├── index.html
│   ├── style.css
│   └── script.js
├── database/
│   └── schema.sql    Manual schema + sample data (optional)
└── README.md
```

## 1. Database setup

Spring Boot will auto-create the `medicine_management_db` database and `medicines`
table on first run (`spring.jpa.hibernate.ddl-auto=update`), so this step is optional.
If you'd rather set it up yourself, run `database/schema.sql` in MySQL Workbench or:

```bash
mysql -u root -p < database/schema.sql
```

## 2. Backend setup (VS Code)

Requirements: JDK 17+, Maven, MySQL running locally, and the
**Extension Pack for Java** + **Spring Boot Extension Pack** in VS Code.

1. Open the `backend/` folder in VS Code.
2. Edit `src/main/resources/application.properties` and set your real MySQL
   username/password:
   ```
   spring.datasource.username=root
   spring.datasource.password=your_mysql_password
   ```
3. Run it:
   - Click "Run" above the `main` method in `MedicineManagementApplication.java`, **or**
   - From a terminal in `backend/`:
     ```bash
     mvn spring-boot:run
     ```
4. The API starts on **http://localhost:8080**. Test it: `GET http://localhost:8080/api/medicines`

## 3. Frontend setup (VS Code)

1. Open the `frontend/` folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` → "Open with Live Server" (or just open the file
   directly in your browser).
4. The page calls the backend at `http://localhost:8080/api/medicines` — make
   sure the backend is running first. If your Live Server port ever changes,
   CORS is already open to all local origins in `CorsConfig.java`.

## API endpoints

| Method | Endpoint                              | Description                  |
|--------|----------------------------------------|-------------------------------|
| GET    | /api/medicines                        | List all medicines            |
| GET    | /api/medicines/{id}                   | Get one medicine              |
| POST   | /api/medicines                        | Add a medicine                |
| PUT    | /api/medicines/{id}                   | Update a medicine             |
| DELETE | /api/medicines/{id}                   | Delete a medicine             |
| GET    | /api/medicines/search?name=xyz        | Search by name                |
| GET    | /api/medicines/category/{category}    | Filter by category            |
| GET    | /api/medicines/expiring?days=30       | Medicines expiring soon       |
| GET    | /api/medicines/low-stock?threshold=10 | Medicines low on stock        |

## Pushing to GitHub

```bash
cd medicine-management-system
git init
git add .
git commit -m "Medicine Management System - initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Possible extensions (good for bonus marks)

- User login (admin/pharmacist roles) with Spring Security
- Supplier management module
- Sales/dispensing log that reduces stock automatically
- Email/SMS alerts for low stock or near-expiry batches
- Export inventory to CSV/PDF

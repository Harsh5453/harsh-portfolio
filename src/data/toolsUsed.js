export const toolsUsed = {
  Java: "I used Java to model item availability, rental requests and approval rules in ShareUp.",
  "Spring Boot":
    "Three services handle accounts, listings and rentals. Each exposes REST endpoints to the React client.",
  React:
    "I connected ShareUp’s approval and return screens to the API. In GymOS I used state to update the floor view.",
  MySQL:
    "ShareUp stores user accounts in relational tables, with Spring Data JPA handling persistence.",
  MongoDB:
    "Rental requests and listings live in separate collections. IDs connect a request to the right item and users.",
  Docker:
    "I containerized the ShareUp backend services so the team could run them in consistent environments.",
  Git: "I used Git and GitHub to track changes to the client and services while working with two teammates.",
  "Spring Security":
    "A JWT identifies the signed-in user. The backend checks roles before allowing owner-only actions.",
  Postman:
    "I tested valid and invalid requests, including missing credentials and changes to rental status.",
};

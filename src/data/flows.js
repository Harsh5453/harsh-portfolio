export const flows = [
  [
    "Sign in",
    "Auth service",
    "MySQL",
    "Identify the borrower",
    "The user signs in. The authentication service checks the account and returns a JWT for future requests.",
  ],
  [
    "Browse",
    "Item service",
    "MongoDB",
    "Find an available camera",
    "The listings query filters out rented items. The client displays the daily price, pickup point and owner details.",
  ],
  [
    "Request",
    "Rental service",
    "MongoDB",
    "Create a pending request",
    "The borrower selects dates. A request links the item and both users. The listing is still available until approval.",
  ],
  [
    "Approve",
    "Rental + item services",
    "MongoDB",
    "Reserve the camera",
    "The owner approves the request. The item status changes to RENTED, removing it from the available listings.",
  ],
  [
    "Return",
    "Rental + item services",
    "MongoDB",
    "Confirm the handover",
    "The borrower uploads a return photo. After the owner confirms receipt, the camera becomes available again.",
  ],
];

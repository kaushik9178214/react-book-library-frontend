import "mdb-react-ui-kit/dist/css/mdb.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import UserProvider from "./context/UserProvider.tsx";
import { BrowserRouter } from "react-router-dom";
import AuthorProvider from "./context/AuthorProvider.tsx";
import CategoryProvider from "./context/CategoryProvider.tsx";
import BookProvider from "./context/BookProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <UserProvider>
        <BookProvider>
          <CategoryProvider>
            <AuthorProvider>
              <App />
            </AuthorProvider>
          </CategoryProvider>
        </BookProvider>
      </UserProvider>
    </BrowserRouter>
  </StrictMode>,
);

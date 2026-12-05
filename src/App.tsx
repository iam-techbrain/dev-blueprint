import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { ThemeProvider } from "@/components/shared/theme-provider";
import { ArchitectureDocsShell } from "@/features/architecture/components/architecture-docs-shell";
import { ExpressPage } from "@/pages/express-page";
import { FastApiPage } from "@/pages/fastapi-page";
import { FlutterPage } from "@/pages/flutter-page";
import { LaravelPage } from "@/pages/laravel-page";
import { NextPage } from "@/pages/next-page";
import { ReactPage } from "@/pages/react-page";
import { SpringBootPage } from "@/pages/springboot-page";

export default function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <BrowserRouter>
        <Routes>
          <Route element={<ArchitectureDocsShell />}>
            <Route index element={<Navigate to="/react" replace />} />
            <Route path="/react" element={<ReactPage />} />
            <Route path="/express" element={<ExpressPage />} />
            <Route path="/next" element={<NextPage />} />
            <Route path="/fastapi" element={<FastApiPage />} />
            <Route path="/laravel" element={<LaravelPage />} />
            <Route path="/springboot" element={<SpringBootPage />} />
            <Route path="/flutter" element={<FlutterPage />} />
            <Route path="*" element={<Navigate to="/react" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

import React from "react";
import "bootstrap/dist/css/bootstrap.min.css"
import { Route, Routes } from "react-router-dom"
import CalendarPage from "../pages/CalendarPage"

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<CalendarPage />} />
      </Routes>
    </>
  )
}

export default App

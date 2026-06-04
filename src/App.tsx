import "./App.css";
import Dropdown from "react-bootstrap/Dropdown";
import { Link, Routes, Route } from "react-router-dom";
import Catalogous from "./pages/Catalogous";
import Groups from "./pages/Groups";
import Home from "./pages/Home";
import "./navbar.css";

function App() {
  return (
    <>
      <div className="mainNav">
        <div className="navbar">
          <Link to="/home">
          <button>Home</button>
        </Link>
          <Dropdown>
            <Dropdown.Toggle variant="secondary">
              Identity
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item as={Link} to="/catalogous">
                Catalogous
              </Dropdown.Item>
              <Dropdown.Item as={Link} to="/groups">
                Groups
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          <Dropdown>
            <Dropdown.Toggle variant="secondary">
              Access Request
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item>Applications</Dropdown.Item>
              <Dropdown.Item>Entitlements</Dropdown.Item>
              <Dropdown.Item>Roles</Dropdown.Item>
              <Dropdown.Item>Trace Request</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          <Dropdown>
            <Dropdown.Toggle variant="secondary">
              Items
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item>My Tasks</Dropdown.Item>
              <Dropdown.Item>Approvals</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          <Dropdown>
            <Dropdown.Toggle variant="secondary">
              Audit
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item>Search</Dropdown.Item>
              <Dropdown.Item>Dashboards</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          <Dropdown>
            <Dropdown.Toggle variant="secondary">
              Admin
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item>Lifecycle</Dropdown.Item>
              <Dropdown.Item>Workflow</Dropdown.Item>
              <Dropdown.Item>Settings</Dropdown.Item>
              <Dropdown.Item>Audit Logs</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

        </div>
      </div>

      {/* ROUTES GO HERE */}
      <Routes>
        <Route path="/catalogous" element={<Catalogous />} />
        <Route path="/groups" element={<Groups />} />
         <Route path="/home" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
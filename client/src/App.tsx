import { List, ListItem, ListItemText, Typography } from "@mui/material";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    axios
      .get<Activity[]>("http://localhost:5001/api/activities")
      .then((response) => setActivities(response.data));

    return () => {};
  }, []);
  const title = "Welcome to reactivities";
  return (
    <>
      <Typography variant="h3" className="app" style={{ color: "red" }}>
        {title}
      </Typography>
      <List>
        {activities.map((activity) => (
          <ListItem key={activity.id}>
            <ListItemText>{activity.title}</ListItemText>
          </ListItem>
        ))}
      </List>
    </>
  );
}

export default App;

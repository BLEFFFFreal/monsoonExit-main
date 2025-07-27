import React, { useEffect, useState } from "react";
import {Box,Button,Card,CardActions,CardContent,CardMedia,Grid,Typography,} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3002/")
      .then((res) => {
        console.log(res.data);
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const deletePost = (id) => {
    axios
      .delete(`http://localhost:3002/delete/${id}`)
      .then(() => {
        setData(data.filter((item) => item._id !== id));
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const updatePost = (item) => {
    navigate("/add", { state: { item } });
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", padding: 2 }}>
      <Grid container spacing={2} sx={{ maxWidth: 1200, justifyContent: "center" }}>
        {data.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item._id}>
            <Card>
              <CardMedia
                component="img"
                height="140"
                image={item.img_url}
                alt={item.title}
              />
              <CardContent>
                <Typography variant="h5" component="div">
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.content}
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  size="small"
                  variant="contained"
                  sx={{ backgroundColor: "#8A2BE2" }}
                  onClick={() => updatePost(item)}
                >
                  Update
                </Button>
                <Button
                  size="small"
                  variant="contained"
                  sx={{ backgroundColor: "#8A2BE2" }}
                  onClick={() => deletePost(item._id)}
                >
                  Delete
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Home;

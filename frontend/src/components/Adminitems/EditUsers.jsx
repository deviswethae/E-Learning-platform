import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Grid,
  Input,
  Textarea,
  Select
} from "@chakra-ui/react";
import  { useState } from "react";
import "./edit.css";
import AdminNavTop from "../AdminNavTop";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {  patchUser } from "../../Redux/AdminReducer/action";

const EditUser = () => {
  const backgroundImageUrl ="";
  const { id } = useParams();
  const dispatch = useDispatch();
  const store = useSelector((store) => store.AdminReducer.users);
  const existedUser = store.filter((el) => el._id === id);
  // console.log("existedUser",existedUser)
  const navigate = useNavigate();

  let obj = {
    name: existedUser[0].name,
    role: existedUser[0].role,
    email: existedUser[0].email,
    password: existedUser[0].password,
    city: existedUser[0].city,
    age: existedUser[0].age,
  };
  const [detail, setDetail] = useState(obj);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDetail((prev) => {
      return { ...prev, [name]: value };
    });
  };
  const handleSubmit = () => {
    //  console.log(detail);
    dispatch(patchUser(id, detail));
    alert("Data Updated Successfully");
    navigate("/admin/users");
  };

  return (
    <Grid className="Nav" h={"99vh"} w="99%" gap={10}>
      {/* <AdminSidebar/>  */}
      <Box mt='80px'>
        <AdminNavTop />
        {/*  */}
        <Flex
          align="center"
          justify="center"
          border={"2px solid black"}
          borderRadius={10}
          className="background"
          style={{
            backgroundImage: `url(${backgroundImageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            width: "100%",
            height: "300px",
          }}
          color={"black"}
          fontWeight={"bold"}
        >
          <Box width={["100%", "80%", "60%", "40%"]} p={4}>
            <FormControl>
              <FormLabel>Name</FormLabel>
              <Input
                type="text"
                placeholder="Enter Course Title"
                name="name"
                border={"1px solid"}
                value={detail.name}
                onChange={handleChange}
              />
            </FormControl>
           
            <FormControl mt={4}>
              <FormLabel>Email</FormLabel>
              <Textarea
                type="email"
                border={"1px solid"}
                placeholder="Enter Email"
                name="email"
                value={detail.email}
                onChange={handleChange}
              />
            </FormControl>
            <FormControl mt={4}>
              <FormLabel>Password</FormLabel>
              <Input
                type="password"
                placeholder="Enter Password"
                name="password"
                border={"1px solid"}
                value={detail.password}
                onChange={handleChange}
              />
            </FormControl>
            <FormControl mt={4}>
              <FormLabel>City</FormLabel>
              <Input
                type="text"
                placeholder="Enter City"
                name="city"
                border={"1px solid"}
                value={detail.city}
                onChange={handleChange}
              />
            </FormControl>
            <FormControl mt={4}>
              <FormLabel>Role</FormLabel>
              <Select
                name="role"
                border={"1px solid"}
                value={detail.role}
                onChange={handleChange}
              >
                <option value="0">--Select Role--</option>
                <option value="admin">Admin</option>
                <option value="teacher">Teacher</option>
                <option value="user">User</option>
              </Select>
            </FormControl>
            <FormControl mt={4}>
              <FormLabel>Age</FormLabel>
              <Input
                type="text"
                border={"1px solid"}
                name="age"
                value={detail.age}
                onChange={handleChange}
              />
            </FormControl>
            <Button
              mt={4}
              colorScheme="blue"
              size="md"
              isFullWidth
              onClick={handleSubmit}
            >
              Submit
            </Button>
          </Box>
        </Flex>
      </Box>
    </Grid>
  );
};

export default EditUser;

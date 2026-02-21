import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Card,
  CardBody,
  Flex,
  Heading,
  Image,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "../UserComponents/UserNavbar";
import Footer from "../../Pages/Footer";
import Payment from "../../Pages/Payment/Payment";
import SingleAbsolute from "./SingleAbsolute";
import SingleList from "./SingleList";
import convertDateFormat from "../../Redux/AdminReducer/action";
import { capitalizeFirstLetter } from "../../Redux/UserReducer/action";

export default function SinglePage() {
  const [res, setRes] = useState({});
  const { id } = useParams();
  const userStore = useSelector((store) => store.UserReducer);
  const { isOpen, onOpen, onClose } = useDisclosure();

  // Corrected URL using template literals
  let vdo_url = `http://localhost:5000/videos/courseVideos/${id}`;

  const getSinglePageData = (id) => {
    const token = userStore?.token;
    fetch(vdo_url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((res) => {
        setRes(res);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getSinglePageData(id);
  }, [id]);

  // Prevent click on video
  const handleClickPrevent = (event) => {
    window.open(
      "https://www.youtube.com/embed/HGTJBPNC-Gw?rel=0&autoplay=1",
      "Video"
    );
  };

  return (
    <div>
      <Navbar />
      <div className="w-full flex justify-center items-center flex-col">
        <div className="w-full bg-neutral-800 flex justify-center p-5">
          <div className="xl:max-h-[320px] px-2 max-w-[598px] xl:max-w-[900px]" style={{ paddingTop: "100px" }}>
            <div className="xl:flex xl:space-x-4">
              <Box className="my-8">
                <Box color="white" width="100%" fontFamily="sans-serif">
                  <Box className="space-y-2">
                    <Text fontSize="2rem" fontWeight="bold">
                      {res?.course?.title || "Course Name"}
                    </Text>
                    <Box className="text-[16px] font-thin w-40vw">
                      {res?.course?.description}
                    </Box>
                    <Box className="rating space-x-2 flex fontWeight-5px">
                      <Box className="text-yellow-300 text-xs">4.8</Box>
                      <Box className="text-[11px]">⭐⭐⭐⭐</Box>
                      <Box className="flex text-[12px] space-x-2">
                        <Box color="#a435f0">(128 ratings)</Box>
                        <Box>35 students</Box>
                      </Box>
                    </Box>
                    <Box className="createdby space-x-2 flex">
                      <Box className="text-[12px]">Created by</Box>
                      <Box color="#a435f0" className="text-[12px] underline">
                        {res?.course?.teacher}
                      </Box>
                    </Box>
                    <Box className="text-[12px] space-x-4 flex">
                      <Box>🌗 Last updated 3/2025</Box>
                      <Box>🌐 English</Box>
                      <Box className="flex">
                        ⌨️ English [Auto], {" , "}
                        <Box color="#a435f0">12 more</Box>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Box>
              <div className="mt-6">
                <SingleAbsolute props={{ ...res?.course, onOpen, onClose }} />
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[598px] xl:mr-72">
          <SingleList />
        </div>

        <Box mt="1rem" bg="#D7DBDD" w="95%" p="5">
          <Flex justify="center">
            <Heading size="xl">
              {capitalizeFirstLetter(res?.course?.title) || "Course Name"}
            </Heading>
          </Flex>
          <Flex mt="1rem" justify="center">
            <Heading size="md">Teacher:</Heading>
            <Heading size="md" ml="1rem">
              {capitalizeFirstLetter(res?.course?.teacher) || "Teacher Name"}
            </Heading>
          </Flex>
          <Flex mt="1rem" justify="center">
            <Heading size="md">Course Created:</Heading>
            <Heading size="md" ml="1rem">
              {convertDateFormat(res?.course?.createdAt)}
            </Heading>
          </Flex>
          <Flex mt="1rem" justify="center">
            <Heading size="md">Total Videos:</Heading>
            <Heading size="md" ml="1rem">
              {res?.course?.videos?.length || 0}
            </Heading>
          </Flex>
        </Box>

        {res?.course?.videos?.length ? (
  <Box mt="40px">
    {res?.course?.videos?.map((video, index) => (
      <Card
        key={index}
        direction={{ base: "column", sm: "row" }}
        overflow="hidden"
        variant="outline"
        border="1px solid"
        m="15px"
      >
        <Box 
          onClick={() => window.open(video.link, "_blank")} // Open correct video link
          position="relative" 
          w="20vw" 
          p="1rem" 
          display="flex" 
          justifyContent="center" 
          alignItems="center" 
          style={{ cursor: "pointer" }} // Show it's clickable
        >
          <Image w="100%" src={video?.img || ""} alt={video?.title} />
        </Box>
        <Stack>
          <CardBody>
            <Heading size="md">{video?.title || "Video Name"}</Heading>
            <Text py="2">{video.description}</Text>
            <Text size="12px">
              <Text fontWeight="bold" display="inline" mr="5px">Instructor:</Text>
              {capitalizeFirstLetter(video?.teacher) || "Teacher Name"}
            </Text>
            <Text size="12px">
              <Text fontWeight="bold" display="inline" mr="5px">Date:</Text>
              {convertDateFormat(video?.createdAt)}
            </Text>
            <Text>
              <Text fontWeight="bold" display="inline" mr="5px">Views:</Text>
              {video?.views || 0}
            </Text>
          </CardBody>
        </Stack>
      </Card>
    ))}
  </Box>
) : (
  <Box mt="3rem" p="1rem 0" borderBottom="1px solid gray" mb="1rem">
    <Text fontSize="1.2rem" fontWeight="bold">
      We are working on the content of this course. Videos will be available soon.
    </Text>
  </Box>
)}
        <Payment isOpen={isOpen} onOpen={onOpen} onClose={onClose} />
        <Footer />
      </div>
    </div>
  );
}

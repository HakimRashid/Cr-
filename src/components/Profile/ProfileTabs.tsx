import { Avatar, Button, Flex, Group, Input, VStack, Box, ScrollArea, FileUpload, Icon, useFileUploadContext, Menu, Portal, useFileUpload } from '@chakra-ui/react'
import React, { useEffect, useState } from 'react'
import { BiGridAlt, BiListUl } from 'react-icons/bi';
import FeedPosts from '../FeedPosts/FeedPosts';
import PostSummary from '../ExploreMore/PostSummary';
import { LuUpload } from 'react-icons/lu';
import { Link as RouterLink } from 'react-router-dom'
import { HiUpload } from 'react-icons/hi';
import { m } from 'framer-motion';
import { BsCaretDownFill } from 'react-icons/bs';

interface ProfileTabsProps {
    isEdit?: boolean;
    username?: string;
    avatarUrl?: string;
}

const ProfileTabs: React.FC<ProfileTabsProps> = ({isEdit, username, avatarUrl}) => {

  const [activeTabs, setActiveTabs] = useState<string>('pst');
  const [gridView, setGridView] = useState<boolean>(false);
  const [hasExperience, setHasExperience] = useState<boolean>(false);
  const btn = [
    { id: 'exp', label: 'Experience & Skills' },
    { id: 'cru', label: "Crü's" },
    { id: 'pst', label: 'Posts' },
    { id: 'links', label: 'Linked Accounts' }
  ]
  const crus = [
    {
        id: 1,
        src: "",
        name: "Crü 1",
        author: "John Doe",
        rating: 4.5
      },
      {
        id: 2, 
        src: "", 
        name: "Crü 2", 
        author: "John Doe",
        rating: 4.5
      },
      {
        id: 3, 
        src: "", 
        name: "Crü 3", 
        author: "John Doe",
        rating: 4.5
      },
      {
        id: 4, 
        src: "", 
        name: "Crü 4", 
        author: "John Doe",
        rating: 4.5
      }];

  function chunkArray<T>(arr: T[], size: number): T[][] {
    const result: T[][] = [];
    for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
  }

const MAX_FILES = 3
const fileUpload = useFileUpload({
  maxFiles: MAX_FILES,
  maxFileSize: 5 * 1024 * 1024, 
  accept: {
    "text/*": [".txt", ".md", ".pdf", ".doc", ".docx"]
  }
})

const ConditionalDropzone = () => {
  const fileUpload = useFileUploadContext()
  const acceptedFiles = fileUpload.acceptedFiles

  if (acceptedFiles.length >= MAX_FILES) {
    return null
  }

  return (
    <FileUpload.Dropzone>
      <Icon size="md" color="fg.muted">
        <LuUpload />
      </Icon>
      <FileUpload.DropzoneContent>
        <Box>Drag and drop files here</Box>
        <Box color="fg.muted">
          {MAX_FILES - acceptedFiles.length} more file
          {MAX_FILES - acceptedFiles.length !== 1 ? "s" : ""} allowed
        </Box>
      </FileUpload.DropzoneContent>
    </FileUpload.Dropzone>
  )
}

  const renderTabContent = () => {switch(activeTabs) {
    case "pst":
      return (
        <VStack w={'full'}>
          <Flex gap={2} w={'98%'} maxH="10vh" alignItems={'left'} align={'left'} p={4} borderColor={"whiteAlpha.300"} borderWidth={1} borderRadius={25} bgColor={"#cfceceff"} boxShadow={"md"} mt={4}>
            <Avatar.Root size="md" bgColor={"black"}>
              <Avatar.Fallback name={username} />
              <Avatar.Image alt={username} src={avatarUrl} />
            </Avatar.Root>
            <Group attached w={'full'}>
              <Input placeholder='Share something...' variant="subtle" color="white"/>
              <Button colorScheme='blue' variant='solid'>Post</Button>
            </Group>
          </Flex>
          <Box w={'full'}>
             <FeedPosts />
          </Box>
        </VStack>);
    case "exp":
      return (
        hasExperience ? (
    <VStack w="full" align="start" p={4} gap={4}>
      <Menu.Root>
        <Menu.Trigger asChild>
          <Button variant="outline" size="sm" mt={4} color={"black"}>
            More Options <BsCaretDownFill />
          </Button>
        </Menu.Trigger>
        <Portal>
          <Menu.Positioner>
            <Menu.Content>
              {fileUpload.acceptedFiles.map((file, id) => (
                <Menu.Item key={id} value={file.name}>{file.name}</Menu.Item>
              ))}
              <Menu.Item value="file-upload">
                <FileUpload.RootProvider value={fileUpload}>
                  <FileUpload.HiddenInput />
                  <FileUpload.Trigger asChild>
                    <Button variant="outline" size="sm">
                      <HiUpload /> Upload file
                    </Button>
                  </FileUpload.Trigger>
                  <FileUpload.List />
                </FileUpload.RootProvider>
              </Menu.Item>
            </Menu.Content>
          </Menu.Positioner>
        </Portal>
      </Menu.Root>
      {/* Uploaded files go here and switching logic */}
    </VStack>
      ) : (
      <Flex justifyContent={"center"} h={"45vh"}>
        <FileUpload.Root maxW="xl" alignItems="stretch" maxFiles={MAX_FILES} alignSelf={"center"} color={"white"}>
          <FileUpload.HiddenInput />
          <ConditionalDropzone />
          <FileUpload.List clearable />
        </FileUpload.Root>
      </Flex>
      ));
    case "cru":
      return (
        <VStack gap={0}>
          <Flex w="full" justifyContent={"space-between"} alignItems={"center"}>
            <Box fontWeight="bold" fontSize="lg">Crü's</Box>
            <Button alignSelf={"end"} colorScheme='blue' variant='ghost' mt={4} color={"black"} onClick={() => (setGridView(!gridView))}>{gridView ? <BiGridAlt /> : <BiListUl />}</Button>
          </Flex>
          <>
            {
            gridView ? chunkArray(crus, 2).map((cruPair, idx) => (
                  <Flex key={idx} w="full" gap={2} py={4}>
                    {cruPair.map((cru) => (
                      <PostSummary key={cru.id} src={cru.src} name={cru.name} creator={cru.author} rating={cru.rating}/>
                    ))}
                  </Flex>
                ))
              : crus.map((cru) => (
                  <Box w="full" p={4} key={cru.id}>
                    <PostSummary src={cru.src} name={cru.name} creator={cru.author} rating={cru.rating}/>
                  </Box>
                ))}
          </>
        </VStack>);
    case "links":
      const linkedAccounts = [
        { name: "Twitter", url: "https://twitter.com/username", icon: "/twitter.svg" },
        { name: "GitHub", url: "https://github.com/username", icon: "/github.svg" },
        { name: "LinkedIn", url: "https://linkedin.com/in/username", icon: "/linkedin.svg" },
        { name: "Facebook", url: "https://facebook.com/username", icon: "/facebook.svg" },
        { name: "Instagram", url: "https://instagram.com/username", icon: "/instagram.svg" }
      ];
      return (
        <VStack w="full" align="start" p={4} gap={4}>
          <Box fontWeight="bold" fontSize="lg">Linked Accounts</Box>
          {chunkArray(linkedAccounts, 2).map((accountPair, idx) => (
            <Flex key={idx} w="full" gap={4}>
              {accountPair.map(account => (
                <Button flex={1} colorScheme="blue" variant="outline" key={account.name} color="black" w={"full"}>
                  <Avatar.Root size="sm" mr={2}>
                    <Avatar.Image src={account.icon} alt={account.name} />
                    <Avatar.Fallback />
                  </Avatar.Root>
                  {account.name}
                </Button>
              ))}
            </Flex> 
          ))}
        </VStack>
      );
    default:
      return null;
    }
  }


  return (
    <Flex gap={4} w="full">
        <VStack flex={1} alignItems={'left'} align={'left'} p={4} gap={4} borderColor={"whiteAlpha.300"} borderWidth={1} borderRadius={25} bgColor={"#cfceceff"} boxShadow={"md"} h={"fit-content"}>
          {btn.map((button) => (
            <Button key={button.id} colorScheme='white' borderWidth={2} color={'black'} variant={activeTabs === button.id ? 'solid' : 'ghost'} onClick={() => {setActiveTabs(button.id)}} data-state="open" _open={{animation: "fade-in 2s ease-out"}}>{button.label}</Button>
          ))}
        </VStack>
        <ScrollArea.Root flex={3} w={"full"} h={"47vh"} variant={"hover"} size={"xs"}>
          <ScrollArea.Viewport css={{
          "--scroll-shadow-size": "2rem",
          maskImage:
            "linear-gradient(#000,#000,transparent 0,#000 var(--scroll-shadow-size),#000 calc(100% - var(--scroll-shadow-size)),transparent)",
          "&[data-at-top]": {
            maskImage:
              "linear-gradient(180deg,#000 calc(100% - var(--scroll-shadow-size)),transparent)",
          },
          "&[data-at-bottom]": {
            maskImage:
              "linear-gradient(0deg,#000 calc(100% - var(--scroll-shadow-size)),transparent)",
          },
        }}>
            <ScrollArea.Content>
              {renderTabContent()}
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar />
        </ScrollArea.Root>
    </Flex>
  )
}

export default ProfileTabs
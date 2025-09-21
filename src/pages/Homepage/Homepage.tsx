import ExploreNew from '@/components/ExploreMore/ExploreNew'
import TrendingCru from '@/components/ExploreMore/TrendingCru'
import FeedPosts from '@/components/FeedPosts/FeedPosts'
import { Box, Flex, ScrollArea, VStack } from '@chakra-ui/react'

const Homepage = () => {
  return (
      <Flex gap={10}>
        <ScrollArea.Root flex={2} maxW={"100%"} maxH={"100vh"}>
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
              <FeedPosts/>
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar>
            <ScrollArea.Thumb bg="gray.600"/>
          </ScrollArea.Scrollbar>
          <ScrollArea.Corner />
        </ScrollArea.Root>

        {/* Right side - Trending Cru's and Explore New */}
        <ScrollArea.Root flex={1} display={{ base: 'none', md: 'block' }} h={"100vh"}>
          <ScrollArea.Viewport css={{
          "--scroll-shadow-size": "4rem",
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
              <VStack gap={8} p={2}>
                <TrendingCru />
                <ExploreNew />
              </VStack>
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar>
            <ScrollArea.Thumb bg="gray.600"/>
          </ScrollArea.Scrollbar>
          <ScrollArea.Corner />
        </ScrollArea.Root>
      </Flex>
  )
}

export default Homepage
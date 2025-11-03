import './App.css';
// import { Button } from './components/ui/button/button'
// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "@/components/ui/accordion"
// import { Switch } from './components/ui/switch'
// import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './components/ui/card'
// import { TypographyH1 } from './components/ui/typography/h1'
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Home from './sections/Home/Home';
import Navbar from './components/custom/Navbar/Navbar';
import Gallery from './sections/Gallery/Gallery';

function App() {
  const sections = ['home', 'gallery', 'information', 'location', 'booking', 'contact'];

  return (
    <div>
      <Navbar sections={sections} />

      <Home />

      <Gallery />

      {/* Other sections (demo placeholders) */}
      {sections.slice(2).map((s) => (
        <section
          id={s}
          key={s}
          className="h-screen flex items-center justify-center bg-gradient-to-b from-gray-100 to-gray-200"
        >
          <h2 className="text-4xl font-semibold text-gray-800 capitalize">{s} Section</h2>
        </section>
      ))}

      {/* <TypographyH1 text="This is a title" />

      <Button size={"sm"}>Click me</Button>

      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>Is it accessible?</AccordionTrigger>
          <AccordionContent>
            Yes. It adheres to the WAI-ARIA design pattern.
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Switch />

      <Card>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card Description</CardDescription>
          <CardAction>Card Action</CardAction>
        </CardHeader>
        <CardContent>
          <p>Card Content</p>
        </CardContent>
        <CardFooter>
          <p>Card Footer</p>
        </CardFooter>
      </Card>

      <Card>
        <Tabs defaultValue="account" className="w-[400px]">
          <TabsList>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
          </TabsList>
          <TabsContent value="account">Make changes to your account here.</TabsContent>
          <TabsContent value="password">Change your password here.</TabsContent>
        </Tabs>
      </Card> */}
    </div>
  );
}

export default App;

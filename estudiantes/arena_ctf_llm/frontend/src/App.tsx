import { Card, CardBody } from "@/components/ui/card";
import { ThemeSelect } from "@/components/ui/theme-select";
import { Topbar } from "@/components/ui/topbar";

// Placeholder until the backend arrives: no screens yet. The design guide lives in frontend/docs/.
export default function App() {
  return (
    <>
      <Topbar title="Arena CTF" titleAs="h1">
        <ThemeSelect />
      </Topbar>
      <main className="mx-auto max-w-page px-4 py-8">
        <Card>
          <CardBody>
            <p className="m-0 text-text-2">
              Las pantallas llegan con el backend. Guía y componentes: <code>frontend/docs/</code>.
            </p>
          </CardBody>
        </Card>
      </main>
    </>
  );
}

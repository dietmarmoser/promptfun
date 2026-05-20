
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Info } from 'lucide-react'

export default function AGBPage() {
  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <div className="space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">Allgemeine Geschäftsbedingungen</h1>
          <p className="text-gray-600">Nutzungsbedingungen für PromptFun</p>
        </div>



        <Card>
          <CardHeader>
            <CardTitle>§ 1 Geltungsbereich</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für die Nutzung der Website PromptFun 
              und aller damit verbundenen Dienste. Durch die Registrierung und Nutzung der Plattform 
              erklären Sie sich mit diesen Bedingungen einverstanden.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>§ 2 Registrierung und Nutzerkonto</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-gray-600">
              2.1 Für die Nutzung bestimmter Funktionen ist eine Registrierung erforderlich.
            </p>
            <p className="text-gray-600">
              2.2 Bei der Registrierung sind wahre und vollständige Angaben zu machen.
            </p>
            <p className="text-gray-600">
              2.3 Sie sind verpflichtet, Ihre Zugangsdaten geheim zu halten und bei Verdacht auf 
              Missbrauch unverzüglich zu ändern.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>§ 3 Nutzung der Plattform</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-gray-600">
              3.1 Die Plattform dient dem Austausch und der Verwaltung von Prompts für KI-Systeme.
            </p>
            <p className="text-gray-600">
              3.2 Sie verpflichten sich, nur legale Inhalte hochzuladen und zu teilen.
            </p>
            <p className="text-gray-600">
              3.3 Die Verbreitung von rechtswidrigen, beleidigenden oder urheberrechtsverletzendem 
              Material ist untersagt.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>§ 4 Inhalte, Urheberrecht und Nutzungsrechte</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-gray-600">
              4.1 Sie behalten die Rechte an Ihren hochgeladenen Inhalten.
            </p>
            <p className="text-gray-600">
              4.2 Durch das Veröffentlichen von Prompts auf der Plattform räumen Sie allen Nutzern 
              ein unwiderrufliches, nicht-exklusives, weltweites und gebührenfreies Recht ein, 
              Ihre Prompts zu betrachten, zu kopieren, zu verwenden, zu bearbeiten und für eigene 
              Zwecke (privat und kommerziell) zu nutzen.
            </p>
            <p className="text-gray-600">
              4.3 <strong>Mit dem Hochladen verzichten Sie auf sämtliche Ansprüche gegenüber anderen 
              Nutzern bezüglich der Verwendung Ihrer veröffentlichten Prompts.</strong> Dies umfasst 
              ausdrücklich auch kommerzielle Nutzungen durch Dritte.
            </p>
            <p className="text-gray-600">
              4.4 Sie versichern, dass Sie über alle erforderlichen Rechte an den hochgeladenen 
              Inhalten verfügen und dass durch deren Veröffentlichung keine Rechte Dritter verletzt werden.
            </p>
            <p className="text-gray-600">
              4.5 Sie verpflichten sich, keine urheberrechtlich geschützten Inhalte ohne entsprechende 
              Berechtigung hochzuladen.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>§ 5 Spenden</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Spenden sind freiwillig und dienen der Unterstützung des Projekts. Es besteht kein 
              Anspruch auf Rückerstattung von Spenden. Spenden begründen keine besonderen 
              Nutzungsrechte oder -pflichten.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>§ 6 Haftung</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Die Nutzung der Plattform erfolgt auf eigene Verantwortung. Eine Haftung für die 
              Verfügbarkeit der Plattform oder die Richtigkeit der Inhalte wird nur im Rahmen der 
              gesetzlichen Bestimmungen übernommen.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>§ 7 Löschung von Inhalten</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Wir behalten uns das Recht vor, Inhalte zu löschen, die gegen diese AGB oder 
              geltendes Recht verstoßen. Bei wiederholten Verstößen kann der Zugang zur 
              Plattform gesperrt werden.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>§ 8 Änderungen der AGB</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Wir behalten uns vor, diese AGB zu ändern. Über Änderungen werden Sie per E-Mail 
              informiert. Widersprechen Sie nicht innerhalb von 4 Wochen, gelten die Änderungen 
              als angenommen.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>§ 9 Schlussbestimmungen</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Es gilt deutsches Recht. Sollten einzelne Bestimmungen unwirksam sein, bleibt die 
              Wirksamkeit der übrigen Bestimmungen unberührt.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Kontakt</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Bei Fragen zu diesen AGB können Sie uns jederzeit kontaktieren:
            </p>
            <br />
            <p className="text-gray-600">
              <strong>Ewald-Moser - Sellerfun GbR</strong><br />
              vertreten durch Kristian Ewald und Dietmar Moser<br />
              Langestr. 10<br />
              D-34590 Wabern
            </p>
            <br />
            <p className="text-gray-600">
              Telefon: 07672341099
            </p>
            <p className="text-gray-600">
              E-Mail: info@sellerfun.de
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

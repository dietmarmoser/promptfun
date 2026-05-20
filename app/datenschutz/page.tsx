
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Info } from 'lucide-react'

export default function DatenschutzPage() {
  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <div className="space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">Datenschutzerklärung</h1>
          <p className="text-gray-600">Informationen zum Schutz Ihrer personenbezogenen Daten</p>
        </div>



        <Card>
          <CardHeader>
            <CardTitle>1. Datenschutz auf einen Blick</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold">Allgemeine Hinweise</h3>
              <p className="text-gray-600">
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen 
                Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit 
                denen Sie persönlich identifiziert werden können.
              </p>
            </div>

            <div>
              <h3 className="font-semibold">Datenerfassung auf dieser Website</h3>
              <p className="text-gray-600">
                Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen 
                Kontaktdaten können Sie dem Impressum dieser Website entnehmen.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>2. Hosting</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Diese Website wird bei einem externen Dienstleister gehostet (Hoster). Die personenbezogenen 
              Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters gespeichert. 
              Hierbei kann es sich v. a. um IP-Adressen, Kontaktanfragen, Meta- und Kommunikationsdaten, 
              Vertragsdaten, Kontaktdaten, Namen, Websitezugriffe und sonstige Daten, die über eine Website 
              generiert werden, handeln.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>3. Allgemeine Hinweise und Pflichtinformationen</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold">Datenschutz</h3>
              <p className="text-gray-600">
                Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir 
                behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen 
                Datenschutzvorschriften sowie dieser Datenschutzerklärung.
              </p>
            </div>

            <div>
              <h3 className="font-semibold">Hinweis zur verantwortlichen Stelle</h3>
              <p className="text-gray-600">
                Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
              </p>
              <br />
              <p className="text-gray-600">
                Ewald-Moser - Sellerfun GbR<br />
                vertreten durch Kristian Ewald und Dietmar Moser<br />
                Langestr. 10<br />
                D-34590 Wabern
              </p>
              <p className="text-gray-600">
                Telefon: 07672341099
              </p>
              <p className="text-gray-600">
                E-Mail: info@sellerfun.de
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>4. Datenerfassung auf dieser Website</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold">Registrierung und Login</h3>
              <p className="text-gray-600">
                Für die Nutzung bestimmter Funktionen können Sie sich auf unserer Website registrieren. 
                Die dabei übermittelten Daten (Name, E-Mail-Adresse, Passwort) verwenden wir nur zum 
                Zwecke der Nutzung des jeweiligen Angebotes oder Dienstes, für den Sie sich registriert haben.
              </p>
            </div>

            <div>
              <h3 className="font-semibold">Prompts und Inhalte</h3>
              <p className="text-gray-600">
                Die von Ihnen erstellten Prompts, hochgeladenen Dateien und sonstigen Inhalte werden 
                auf unseren Servern gespeichert. Diese Daten sind für andere registrierte Nutzer sichtbar, 
                soweit Sie diese öffentlich geteilt haben.
              </p>
              <br />
              <p className="text-gray-600">
                <strong>Wichtiger Hinweis zur Nutzung Ihrer Prompts:</strong> Durch das Veröffentlichen 
                von Prompts willigen Sie ein, dass andere Nutzer diese Prompts verwenden, kopieren, 
                bearbeiten und für eigene Zwecke (privat und kommerziell) nutzen dürfen. Mit der 
                Veröffentlichung verzichten Sie ausdrücklich auf sämtliche datenschutzrechtlichen 
                Ansprüche gegenüber anderen Nutzern bezüglich der Verwendung dieser Inhalte. Die 
                allgemeinen Datenschutzrechte gemäß DSGVO (Auskunft, Berichtigung, Löschung) bleiben 
                davon unberührt und können jederzeit gegenüber dem Betreiber geltend gemacht werden.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>5. Ihre Rechte</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten 
              personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung 
              sowie ein Recht auf Berichtigung oder Löschung dieser Daten. Hierzu sowie zu weiteren 
              Fragen zum Thema personenbezogene Daten können Sie sich jederzeit unter der im Impressum 
              angegebenen Adresse an uns wenden.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

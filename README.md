# Test NextStep lokalt

## Om NextStep

NextStep er udviklet som en del af mit bachelorprojekt med afsæt i mit praktikophold hos Knowit og samarbejdet med HackYourFuture (HYF).

Formålet er at undersøge, hvordan en digital løsning kan hjælpe HYF's trainees og graduates med at forberede sig på deres første job inden for tech i Danmark.

Applikationen fungerer som et personligt arbejdsrum med et karriereorienteret roadmap, der skal skabe struktur, overblik og synlig fremgang. Brugeren kan tilgå vejledning, gennemføre opgaver i eget tempo og følge sin udvikling.

NextStep er en MVP med fokus på at afprøve konceptet og dets kernefunktionalitet. Indholdet i roadmappets enkelte steps og tasks er foreløbigt eksempelindhold, som kræver yderligere research og faglig kvalificering. Fokus i denne testrunde er derfor applikationens funktionalitet frem for kvaliteten af det konkrete indhold.

## Sådan starter du appen

Du skal have Docker installeret og kørende på din computer.

1. Åbn `.env.example` i projektmappen, og følg instruktionerne i filen. Du skal ende med din egen `.env` ved siden af `docker-compose.yml`.
2. Åbn en terminal i projektmappen, og kør:

   ```bash
   docker compose up --build
   ```

3. Når appen er startet, skal du åbne [localhost:5173](http://localhost:5173).

## Prøv appen

Der er allerede indsamlet feedback på konceptet fra andre virksomheder. Prøv nedenstående forløb, og tjek, om funktionerne virker som beskrevet. De korte forløb er bevidste. Det skal føles let at komme i gang og ligetil at bruge appen. Feedback og idéer er stadig meget velkomne.

### 1. Opret en bruger og log ind

Opret en konto med fiktive testoplysninger, og log ind med den nye konto. Du skal lande på dashboardet.

### 2. Ændr dine brugeroplysninger

Åbn **Profile**, ændr fx dit kaldenavn, og gem. Genindlæs siden, og tjek, at det nye kaldenavn stadig vises på profilen.

### 3. Slå totrinslogin til (valgfrit)

Hvis du har en authenticator-app, så start opsætningen på **Profile**, scan QR-koden, og bekræft med en engangskode. Tjek, at profilen viser, at totrinslogin er slået til. Spring trinnet over, hvis du ikke har en authenticator-app.

### 4. Gem fremgang i roadmapen

Åbn **Roadmap → Details**, vælg trin 3, og sæt flueben ved et par opgaver. Log ud, og log derefter ind igen. Hvis du slog totrinslogin til, skal du også indtaste en frisk engangskode. Gå tilbage til trin 3, og tjek, at fluebenene stadig er der.

Hvis noget går galt eller føles uklart, så skriv gerne, hvilket trin du var på, hvad du forventede, og hvad der skete.

## Stop appen

Tryk `Ctrl+C` i terminalen, og kør `docker compose down`.
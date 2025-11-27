document.addEventListener('DOMContentLoaded', () => {
    const navButtons = document.querySelectorAll('.nav-btn');
    const contentArea = document.getElementById('content-area');

    // Content Data
    const modules = {
        english: {
            title: "English A: Literature",
            menu: [
                { id: 'paper1', label: 'Paper 1: Guided Analysis' },
                { id: 'paper2', label: 'Paper 2: Comparative Essay' },
                { id: 'devices', label: 'Literary Devices' },
                { id: 'transitions', label: 'Transition Words' },
                { id: 'samples', label: 'Band 7 Samples' }
            ],
            content: {
                paper1: `
                    <h3>Paper 1: Guided Textual Analysis</h3>
                    <div class="highlight-box">
                        <strong>Goal:</strong> Analyze a previously unseen non-literary text (SL) or two texts (HL). Focus on how the author uses stylistic features to create meaning.
                    </div>
                    <h4>Structure (The "Big 5")</h4>
                    <ul>
                        <li><strong>Audience & Purpose:</strong> Who is it for? Why was it written?</li>
                        <li><strong>Content & Theme:</strong> What is happening? What is the deeper message?</li>
                        <li><strong>Tone & Mood:</strong> What is the author's attitude? How does it make the reader feel?</li>
                        <li><strong>Stylistic Devices:</strong> Metaphors, imagery, layout, fonts, etc.</li>
                        <li><strong>Structure:</strong> How is the text organized?</li>
                    </ul>
                    <h4>Essay Structure</h4>
                    <ol>
                        <li><strong>Introduction:</strong> Hook, Context, Thesis Statement (mentioning the Big 5).</li>
                        <li><strong>Body Paragraphs (3-4):</strong> PEEL method (Point, Evidence, Explanation, Link). Group by theme or stylistic device.</li>
                        <li><strong>Conclusion:</strong> Restate thesis, summarize main points, final thought.</li>
                    </ol>
                `,
                paper2: `
                    <h3>Paper 2: Comparative Essay</h3>
                    <div class="highlight-box">
                        <strong>Goal:</strong> Compare and contrast two literary works you have studied in response to a specific question.
                    </div>
                    <h4>Key Requirements</h4>
                    <ul>
                        <li>Focus on the question (do not just retell the plot).</li>
                        <li>Compare similarities AND differences.</li>
                        <li>Analyze authorial choices.</li>
                    </ul>
                    <h4>Structure Options</h4>
                    <p><strong>Block Method:</strong> Analyze Text A fully, then Text B fully, then compare in a final section (Risky - often leads to less synthesis).</p>
                    <p><strong>Alternating Method (Recommended):</strong> Organize by theme/point. In each paragraph, discuss Text A and Text B together.</p>
                `,
                devices: `
                    <h3>Essential Literary Devices</h3>
                    <div class="vocab-list">
                        <div class="vocab-item"><span class="vocab-term">Alliteration</span><span class="vocab-def">Repetition of initial consonant sounds.</span></div>
                        <div class="vocab-item"><span class="vocab-term">Allusion</span><span class="vocab-def">Reference to a well-known person, event, or work.</span></div>
                        <div class="vocab-item"><span class="vocab-term">Imagery</span><span class="vocab-def">Descriptive language appealing to senses.</span></div>
                        <div class="vocab-item"><span class="vocab-term">Juxtaposition</span><span class="vocab-def">Placing two things close together for contrasting effect.</span></div>
                        <div class="vocab-item"><span class="vocab-term">Metaphor</span><span class="vocab-def">Direct comparison without 'like' or 'as'.</span></div>
                        <div class="vocab-item"><span class="vocab-term">Personification</span><span class="vocab-def">Giving human traits to non-human objects.</span></div>
                        <div class="vocab-item"><span class="vocab-term">Symbolism</span><span class="vocab-def">Objects representing deeper meanings.</span></div>
                        <div class="vocab-item"><span class="vocab-term">Tone</span><span class="vocab-def">The writer's attitude toward the subject.</span></div>
                    </div>
                `,
                transitions: `
                    <h3>Academic Transition Words</h3>
                    <p>Use these to improve the flow and sophistication of your writing.</p>
                    <h4>To Add Ideas</h4>
                    <p>Furthermore, Moreover, Additionally, In addition, Likewise, Similarly.</p>
                    <h4>To Contrast</h4>
                    <p>However, Conversely, On the other hand, Nevertheless, In contrast, Despite this.</p>
                    <h4>To Conclude</h4>
                    <p>Consequently, Therefore, Thus, Hence, Ultimately, In conclusion.</p>
                `,
                samples: `
                    <h3>Band 7 Sample Essays (Full Versions & Examiner Comments)</h3>
                    <div class="highlight-box">
                        <strong>Examiner's Note:</strong> These essays demonstrate Band 7 qualities: perceptive analysis, excellent organization, and precise language.
                    </div>
                    
                    <h4>Paper 1: Non-Literary Text Analysis</h4>
                    <p><strong>Text:</strong> "Water for All" (Charity Appeal)</p>
                    <div class="sample-essay">
                        <p><strong>Introduction</strong></p>
                        <p>The charity appeal "Water for All," published in 2023, effectively utilizes a combination of emotive imagery, direct address, and statistical data to persuade its affluent Western audience to donate. By constructing a stark contrast between the reader's abundance and the subject's scarcity, the text aims to evoke guilt and immediate action. The author leverages the visual dominance of a suffering child alongside a hopeful tonal shift to manipulate the reader's emotional response.</p>
                        
                        <p><strong>Body Paragraph 1: Visual Analysis</strong></p>
                        <p>The dominant visual element—a close-up of a child's hands cupping dirty water—serves as the focal point of the text. The use of high-contrast lighting highlights the turbidity of the water, symbolizing the immediate danger of disease. The child's face is cropped out, focusing the viewer solely on the act of drinking. This synecdoche reduces the child to their basic need, stripping away individual identity to represent a universal crisis. This visual choice forces the reader to confront the raw reality of water scarcity without the "distraction" of a specific personality, thereby making the suffering feel more pervasive and urgent.</p>
                        
                        <p><strong>Body Paragraph 2: Tone and Diction</strong></p>
                        <p>The text shifts from a tone of desperation to one of hope, a common trope in charity advertising known as "poverty porn" followed by "salvation." Initially, words like "crisis," "deadly," and "urgent" create an atmosphere of fear. However, the second half introduces solution-oriented language: "life-saving," "transform," and "future." This lexical cohesion guides the reader emotionally: first, they are made to feel helpless, and then they are offered a specific role as a "savior." The use of the imperative "Donate today" capitalizes on this emotional journey, converting the cultivated guilt into financial action.</p>
                        
                        <p><strong>Conclusion</strong></p>
                        <p>In conclusion, "Water for All" is a masterclass in persuasive rhetoric. Through the strategic interplay of distressing visuals and empowering text, the author successfully positions the reader as the only solution to a deadly problem. While the text relies on somewhat manipulative emotional tropes, they are deployed with high effectiveness to achieve the text's primary purpose: fundraising.</p>
                    </div>
                    <div class="examiner-comment">
                        <h5>📝 Examiner's Comments</h5>
                        <ul>
                            <li><strong>Criterion A (Understanding):</strong> Excellent grasp of the text's persuasive purpose.</li>
                            <li><strong>Criterion B (Analysis):</strong> Strong analysis of visual elements (lighting, cropping) and linguistic devices (lexical cohesion, imperative).</li>
                            <li><strong>Criterion C (Focus):</strong> The essay remains tightly focused on *how* the author persuades.</li>
                        </ul>
                    </div>

                    <hr style="margin: 30px 0; border-top: 1px solid #ddd;">

                    <h4>Paper 2: Comparative Essay</h4>
                    <p><strong>Topic:</strong> The role of minor characters in <em>A Doll's House</em> and <em>The Great Gatsby</em>.</p>
                    <div class="sample-essay">
                        <p><strong>Introduction</strong></p>
                        <p>Minor characters are often dismissed as mere plot devices, yet in Henrik Ibsen's <em>A Doll's House</em> and F. Scott Fitzgerald's <em>The Great Gatsby</em>, they serve as essential catalysts for the protagonists' development and as mirrors reflecting the societal flaws of their respective eras. While Mrs. Linde in Ibsen's play acts as a pragmatic foil to Nora's idealism, Jordan Baker in Fitzgerald's novel reflects the careless cynicism that surrounds Gatsby. Ultimately, both authors use these secondary figures to expose the illusions under which their protagonists live.</p>
                        
                        <p><strong>Body Paragraph 1: Foils to the Protagonist</strong></p>
                        <p>Mrs. Linde serves as a direct foil to Nora Helmer. While Nora is introduced as a "squirrel" and "spendthrift," living a sheltered life of performative happiness, Mrs. Linde is presented as a widow who has "worked" and "suffered." Her arrival forces Nora to confront the reality of the world outside her "doll house." When Mrs. Linde calls Nora a "child," it triggers Nora's defensive revelation of her secret loan, setting the plot in motion. In contrast, Jordan Baker does not challenge Gatsby but rather reinforces the superficiality of his world. As a "incurably dishonest" golfer, she represents the moral vacuum of the Jazz Age. While Mrs. Linde pushes Nora toward truth, Jordan's presence highlights the falsity of Gatsby's dream.</p>
                        
                        <p><strong>Body Paragraph 2: Societal Reflections</strong></p>
                        <p>Beyond their relationship to the protagonists, these characters embody societal critiques. Mrs. Linde's pragmatic marriage of convenience ("I had a helpless mother and two little brothers") highlights the economic powerlessness of women in 19th-century Norway. She sacrificed love for survival, a choice Nora eventually refuses. Conversely, Jordan Baker represents the "New Woman" of the 1920s—independent but emotionally detached. Her driving metaphor ("It takes two to make an accident") encapsulates the reckless entitlement of the American upper class. Both characters thus serve as vehicles for the authors' social commentary: Ibsen on gender inequality, Fitzgerald on class privilege.</p>
                        
                        <p><strong>Conclusion</strong></p>
                        <p>Ultimately, neither Nora nor Gatsby could be fully understood without these secondary figures. Mrs. Linde provides the reality check that allows Nora to slam the door, while Jordan Baker provides the cynical backdrop against which Gatsby's romanticism shines and ultimately fails. These minor characters are not just furniture in the narrative; they are the walls against which the protagonists crash.</p>
                    </div>
                    <div class="examiner-comment">
                        <h5>📝 Examiner's Comments</h5>
                        <ul>
                            <li><strong>Criterion A (Knowledge):</strong> Detailed references to specific scenes and quotes.</li>
                            <li><strong>Criterion B (Response):</strong> The comparison is sustained throughout (using "While," "Conversely").</li>
                            <li><strong>Criterion C (Language):</strong> Sophisticated vocabulary ("pragmatic foil," "moral vacuum," "performative happiness").</li>
                        </ul>
                    </div>
                `
            }
        },
        french: {
            title: "Français B",
            menu: [
                { id: 'texttypes', label: 'Text Types & Formats' },
                { id: 'connectors', label: 'Connecteurs Logiques' },
                { id: 'phrases', label: 'Useful Phrases' },
                { id: 'samples', label: 'Exemplaires (7/7)' }
            ],
            content: {
                texttypes: `
                    <h3>Text Types & Formats</h3>
                    <div class="highlight-box">
                        <strong>Important:</strong> Using the correct format (register, layout) is crucial for Criterion B.
                    </div>
                    <h4>Lettre Formelle (Formal Letter)</h4>
                    <ul>
                        <li><strong>Header:</strong> Your address (left), Date, Recipient address (right).</li>
                        <li><strong>Salutation:</strong> Monsieur/Madame,</li>
                        <li><strong>Closing:</strong> "Veuillez agréer, Monsieur/Madame, l'expression de mes salutations distinguées."</li>
                    </ul>
                    <h4>Article</h4>
                    <ul>
                        <li><strong>Title:</strong> Catchy and relevant.</li>
                        <li><strong>Intro:</strong> Hook the reader.</li>
                        <li><strong>Body:</strong> Subheadings, clear paragraphs.</li>
                        <li><strong>Author:</strong> "Par [Nom]"</li>
                    </ul>
                    <h4>Blog</h4>
                    <ul>
                        <li><strong>Title:</strong> Informal/Catchy.</li>
                        <li><strong>Date/Time:</strong> e.g., "Publié le 12 mai à 14h30".</li>
                        <li><strong>Tone:</strong> Personal, engaging (use "Je").</li>
                        <li><strong>Interaction:</strong> "Laissez un commentaire !"</li>
                    </ul>
                `,
                connectors: `
                    <h3>Connecteurs Logiques</h3>
                    <div class="vocab-list">
                        <div class="vocab-item"><span class="vocab-term">D'abord</span><span class="vocab-def">Firstly</span></div>
                        <div class="vocab-item"><span class="vocab-term">Ensuite</span><span class="vocab-def">Then / Next</span></div>
                        <div class="vocab-item"><span class="vocab-term">De plus</span><span class="vocab-def">Furthermore</span></div>
                        <div class="vocab-item"><span class="vocab-term">Cependant</span><span class="vocab-def">However</span></div>
                        <div class="vocab-item"><span class="vocab-term">Néanmoins</span><span class="vocab-def">Nevertheless</span></div>
                        <div class="vocab-item"><span class="vocab-term">Par conséquent</span><span class="vocab-def">Consequently</span></div>
                        <div class="vocab-item"><span class="vocab-term">En revanche</span><span class="vocab-def">On the other hand</span></div>
                        <div class="vocab-item"><span class="vocab-term">Pour conclure</span><span class="vocab-def">To conclude</span></div>
                    </div>
                `,
                phrases: `
                    <h3>Useful Phrases for Analysis</h3>
                    <ul>
                        <li><strong>To express opinion:</strong> "À mon avis..." (In my opinion), "Je suis convaincu que..." (I am convinced that).</li>
                        <li><strong>To agree:</strong> "Je partage l'avis de..." (I share the opinion of).</li>
                        <li><strong>To disagree:</strong> "Je ne suis pas d'accord avec..." (I do not agree with).</li>
                        <li><strong>To emphasize:</strong> "Il faut souligner que..." (It must be emphasized that).</li>
                    </ul>
                `,
                samples: `
                    <h3>Exemplaires de Production Écrite (7/7)</h3>
                    <div class="highlight-box">
                        <strong>Note de l'examinateur :</strong> Ces exemples montrent une maîtrise parfaite du registre, du format et de la langue (Critère B et C).
                    </div>

                    <h4>1. Lettre Formelle (Réclamation)</h4>
                    <div class="sample-essay">
                        <p style="text-align: right;">Paris, le 15 août 2023</p>
                        <p>Jean Dupont<br>12 Rue de la Paix<br>75000 Paris<br>jean.dupont@email.com</p>
                        <br>
                        <p>Monsieur le Directeur de l'Hôtel Bellevue,<br>14 Avenue des Vagues<br>06000 Nice</p>
                        <br>
                        <p><strong>Objet : Réclamation concernant mon séjour du 10 au 15 juillet</strong></p>
                        <br>
                        <p>Monsieur le Directeur,</p>
                        <p>Je vous écris ce jour pour vous faire part de mon profond mécontentement concernant le séjour que j'ai effectué dans votre établissement, l'Hôtel Bellevue, la semaine dernière.</p>
                        <p>En effet, votre site internet et votre brochure promettaient "un havre de paix" et une "vue imprenable sur la mer". Or, à mon arrivée, j'ai découvert avec stupeur que ma chambre donnait directement sur un chantier de construction bruyant, actif dès 7 heures du matin. Le repos que je recherchais a donc été impossible.</p>
                        <p>De plus, la climatisation de la chambre 304 était en panne. Malgré mes trois signalements à la réception, aucune réparation n'a été effectuée. En pleine période de canicule, avec des températures dépassant les 35 degrés, cela a rendu les nuits insupportables et a eu un impact négatif sur ma santé.</p>
                        <p>Compte tenu de ces désagréments majeurs qui ne correspondent en rien aux prestations 4 étoiles facturées, je vous demande, par la présente, un dédommagement à hauteur de 50% du prix total du séjour. Sans réponse favorable de votre part sous huit jours, je me verrai dans l'obligation de contacter les associations de consommateurs.</p>
                        <p>Dans l'attente de votre réponse, je vous prie d'agréer, Monsieur, l'expression de mes salutations distinguées.</p>
                        <p>Jean Dupont</p>
                    </div>
                    <div class="examiner-comment">
                        <h5>📝 Commentaires de l'examinateur</h5>
                        <ul>
                            <li><strong>Format :</strong> Respect parfait de la mise en page (adresses, date, objet).</li>
                            <li><strong>Registre :</strong> Ton formel et ferme mais poli ("Je vous prie d'agréer...").</li>
                            <li><strong>Contenu :</strong> Les plaintes sont précises et justifiées, et la demande est claire.</li>
                        </ul>
                    </div>

                    <hr style="margin: 30px 0; border-top: 1px solid #ddd;">

                    <h4>2. Blog (Voyage/Environnement)</h4>
                    <div class="sample-essay">
                        <p><strong>Titre: Mon voyage zéro déchet : Mission Impossible ?</strong></p>
                        <p><em>Publié le 20 septembre par Sophie | Voyage, Écologie</em></p>
                        <p>Salut les amis !</p>
                        <p>Vous savez que j'essaie de réduire mon empreinte carbone depuis un an (adieu les pailles en plastique !). Alors, pour mes vacances en Grèce cet été, je me suis lancé un défi un peu fou : voyager pendant deux semaines sans générer de déchets plastiques. Utopique ? Peut-être pas !</p>
                        
                        <p><strong>Le défi de l'eau</strong></p>
                        <p>Au début, c'était galère. Refuser les bouteilles d'eau en plastique sous 35 degrés ? Compliqué. Mais j'ai vite découvert que la Grèce regorge de fontaines publiques d'eau potable ! Avec ma gourde en inox fidèle, je n'ai pas acheté une seule bouteille. Petite victoire pour moi, grande victoire pour les océans.</p>
                        
                        <p><strong>Manger local et sans emballage</strong></p>
                        <p>J'ai aussi redécouvert le plaisir des marchés locaux. Oubliez les supermarchés où tout est emballé sous vide. Sur les marchés d'Athènes, j'ai acheté des olives, du fromage et des fruits directement dans mes propres boîtes en verre. Les commerçants étaient d'abord surpris, puis ravis ! C'est ça aussi le voyage : échanger, discuter et montrer qu'une autre façon de consommer est possible.</p>
                        
                        <p><strong>Bilan ?</strong></p>
                        <p>Ce n'était pas parfait (j'ai craqué pour une glace... avec une cuillère en plastique, oups !), mais j'ai réduit mes déchets de 90%. Comme quoi, voyager écolo, c'est surtout une question d'organisation.</p>
                        <p>Et vous, quels sont vos astuces pour voyager vert ? Dites-le-moi en commentaire ci-dessous ! 👇</p>
                    </div>
                    <div class="examiner-comment">
                        <h5>📝 Commentaires de l'examinateur</h5>
                        <ul>
                            <li><strong>Ton :</strong> Très engageant et personnel ("Salut les amis", "oups !").</li>
                            <li><strong>Format :</strong> Titre accrocheur, sous-titres, et appel à l'action à la fin.</li>
                            <li><strong>Langue :</strong> Vocabulaire varié ("empreinte carbone", "utopique", "galère" - registre familier approprié pour un blog).</li>
                        </ul>
                    </div>
                `
            }
        },
        history: {
            title: "IB History",
            menu: [
                { id: 'opvl', label: 'OPVL Analysis' },
                { id: 'essay', label: 'Essay Structure' },
                { id: 'paper1', label: 'Paper 1 Tips' },
                { id: 'samples', label: 'Band 7 Essays' }
            ],
            content: {
                opvl: `
                    <h3>OPVL Source Analysis</h3>
                    <div class="highlight-box">
                        Use this for Paper 1 Q3 and internal assessments.
                    </div>
                    <h4>Origin</h4>
                    <p>Who created it? When? Where? Is it a primary or secondary source?</p>
                    <h4>Purpose</h4>
                    <p>Why was it created? To persuade? To inform? To record? Who is the audience?</p>
                    <h4>Value</h4>
                    <p>What can we learn from it? Does it show a specific perspective? Is it an eyewitness account?</p>
                    <h4>Limitation</h4>
                    <p>What is missing? Is it biased? Is it propaganda? Was it written long after the event?</p>
                `,
                essay: `
                    <h3>Essay Structure (Paper 2 & 3)</h3>
                    <h4>Introduction</h4>
                    <ul>
                        <li><strong>Define key terms</strong> in the question.</li>
                        <li><strong>Contextualize</strong> the topic (dates, regions).</li>
                        <li><strong>Thesis Statement:</strong> Direct answer to the question with your main argument.</li>
                        <li><strong>Roadmap:</strong> Briefly mention the points you will cover.</li>
                    </ul>
                    <h4>Body Paragraphs</h4>
                    <ul>
                        <li><strong>Topic Sentence:</strong> Clear argument linking back to the thesis.</li>
                        <li><strong>Evidence:</strong> Specific facts, dates, names, statistics.</li>
                        <li><strong>Analysis:</strong> Explain HOW the evidence supports your argument.</li>
                        <li><strong>Perspectives:</strong> Mention historiography or alternative views.</li>
                        <li><strong>Link:</strong> Connect back to the question.</li>
                    </ul>
                    <h4>Conclusion</h4>
                    <ul>
                        <li>Synthesize your arguments (don't just list them).</li>
                        <li>Final judgment on the question.</li>
                    </ul>
                `,
                paper1: `
                    <h3>Paper 1: Source Paper</h3>
                    <ul>
                        <li><strong>Q1a (3 marks):</strong> "What does Source X suggest..." - 3 distinct points.</li>
                        <li><strong>Q1b (2 marks):</strong> "What is the message..." - 1 point for message, 1 for visual evidence.</li>
                        <li><strong>Q2 (4 marks):</strong> OPVL of one source.</li>
                        <li><strong>Q3 (6 marks):</strong> Compare and Contrast two sources.</li>
                        <li><strong>Q4 (9 marks):</strong> "Using the sources and your own knowledge..." - Treat it like a mini-essay.</li>
                    </ul>
                `,
                samples: `
                    <h3>History Paper 2 & 3: Band 7 Essays</h3>
                    <div class="highlight-box">
                        <strong>Examiner's Note:</strong> These essays demonstrate excellent knowledge (Criterion A) and a clear, sustained argument (Criterion B).
                    </div>

                    <h4>Paper 2: Authoritarian States</h4>
                    <p><strong>Question:</strong> "Conditions in which authoritarian states emerged were mainly determined by economic factors." Discuss with reference to two states.</p>
                    <div class="sample-essay">
                        <p><strong>Introduction</strong></p>
                        <p>The rise of authoritarian states in the 20th century is often attributed to economic instability, which creates a vacuum of power and desperation. However, while economic crises provided the fertile ground for leaders like Hitler in Germany and Mao in China, political weakness and the manipulation of social division were equally critical. Thus, while economic factors were a necessary condition for both, they were not sufficient on their own; in China, specifically, socio-political factors played a more dominant role than in Germany.</p>
                        
                        <p><strong>Body Paragraph 1: Germany (Economic Dominance)</strong></p>
                        <p>Undoubtedly, the Great Depression of 1929 was the primary catalyst for Hitler's rise. The recall of US loans (Dawes Plan) led to the collapse of the German economy, resulting in 6 million unemployed by 1932. This desperation made the Nazi promise of "Work and Bread" incredibly appealing to a starving population. The correlation is clear: as unemployment rose, so did the Nazi vote share (becoming the largest party in 1932). In this context, the economic factor was determinant; without the Depression, the "Golden Years" of the Weimar Republic might have continued, and Hitler would have remained on the fringe.</p>
                        
                        <p><strong>Body Paragraph 2: China (Socio-Political Dominance)</strong></p>
                        <p>In contrast, while China faced economic hardship, Mao's rise was more deeply rooted in the socio-political vacuum left by the warlord era and the failure of the GMD to unify the country. The Chinese peasantry suffered not just from poverty, but from the brutality of landlords and the corruption of Chiang Kai-shek's regime. Mao's rise was fueled by his military strategy (Guerrilla warfare) and his political ideology (Mass Line), which mobilized the peasants. The Long March (1934-35) was a political and military triumph, not an economic one. Therefore, while economic inequality existed, it was the political mobilization of the peasantry that determined Mao's emergence.</p>
                        
                        <p><strong>Body Paragraph 3: Synthesis</strong></p>
                        <p>Comparing the two, economic factors were more "determinant" in Germany because the collapse was sudden and catastrophic, destroying a functioning democracy. In China, the economy had been agrarian and poor for centuries; the "change" that allowed Mao to rise was political fragmentation and the Japanese invasion, which weakened the GMD. Hitler rode a wave of economic panic; Mao fought a long political and military war.</p>
                        
                        <p><strong>Conclusion</strong></p>
                        <p>In conclusion, the statement is only partially valid. Economic factors were the main determinant for Hitler, as the Depression directly delegitimized the Weimar Republic. However, for Mao, while economic grievances existed, the determining factors were the political corruption of the GMD and the military success of the CCP. Thus, one cannot generalize that economic factors are always the "main" determinant.</p>
                    </div>
                    <div class="examiner-comment">
                        <h5>📝 Examiner's Comments</h5>
                        <ul>
                            <li><strong>Structure:</strong> Clear "Compare and Contrast" structure (Germany vs. China).</li>
                            <li><strong>Analysis:</strong> Nuanced argument (Economic factors were "necessary but not sufficient").</li>
                            <li><strong>Evidence:</strong> Specific details (Dawes Plan, 6 million unemployed, Long March).</li>
                        </ul>
                    </div>

                    <hr style="margin: 30px 0; border-top: 1px solid #ddd;">

                    <h4>Paper 3: Cold War (Ideology vs National Interests)</h4>
                    <p><strong>Question:</strong> "The breakdown of the Grand Alliance was caused more by ideology than by national interests." Discuss.</p>
                    <div class="sample-essay">
                        <p><strong>Introduction</strong></p>
                        <p>The transition from allies to enemies between 1945 and 1949 is a complex interplay of fear and expansionism. While national interests (security for the USSR, trade for the USA) were significant, it was the fundamental ideological incompatibility between Capitalism and Communism that made these interests mutually exclusive. Therefore, ideology was the primary cause, as it dictated how each side interpreted the other's actions.</p>
                        
                        <p><strong>Body Paragraph 1: The Lens of Ideology</strong></p>
                        <p>The Truman Doctrine (1947) framed the conflict as a moral crusade ("two ways of life"). This ideological lens meant that every Soviet move for security was interpreted by the US as aggressive communist expansion. For example, when Stalin rigged elections in Poland, he viewed it as creating a security buffer zone (National Interest). However, the US viewed it as a violation of the Declaration of Liberated Europe and proof of Stalin's desire for world domination (Ideology). Without the ideological distrust, a compromise on Poland might have been possible.</p>
                        
                        <p><strong>Body Paragraph 2: Marshall Plan vs COMECON</strong></p>
                        <p>Economic policies were also weaponized by ideology. The Marshall Plan was ostensibly an economic aid package (National Interest: US trade markets). However, the USSR viewed it as "Dollar Imperialism"—an ideological attack on their sphere of influence. In response, Stalin created COMECON. These were not just economic treaties; they were ideological declarations that divided Europe into two hostile camps. The economic "interest" was subservient to the ideological goal of containment (USA) or protection (USSR).</p>
                        
                        <p><strong>Conclusion</strong></p>
                        <p>Ultimately, national interests provided the *content* of the disputes (borders, money), but ideology provided the *context* that made them unsolvable. Because both sides believed the other's system was illegitimate and expansionist by nature, traditional diplomacy failed. Thus, ideology was the main cause of the breakdown.</p>
                    </div>
                    <div class="examiner-comment">
                        <h5>📝 Examiner's Comments</h5>
                        <ul>
                            <li><strong>Argument:</strong> Sophisticated distinction between "content" and "context."</li>
                            <li><strong>Perspectives:</strong> Analyzes how *both* sides viewed events through an ideological lens.</li>
                            <li><strong>Historiography:</strong> Aligns with the Post-Revisionist view (it wasn't just one side's fault, but mutual misunderstanding).</li>
                        </ul>
                    </div>
                `
            }
        },
        writing: {
            title: "Writing Lab",
            menu: [
                { id: 'editor', label: 'Editor & Analysis' }
            ],
            content: {
                editor: `
                    <h3>Essay Editor</h3>
                    <p>Paste your essay below for instant feedback on structure, vocabulary, and flow.</p>
                    <div class="writing-container">
                        <textarea class="writing-textarea" id="essay-input" placeholder="Start writing or paste your text here..."></textarea>
                        <button class="analyze-btn" id="analyze-btn">Analyze Writing</button>
                    </div>
                    
                    <div id="feedback-panel" class="feedback-panel">
                        <div class="feedback-header">
                            <h4>Analysis Results</h4>
                            <div class="score-badge" id="score-display">IB Score: -/7</div>
                        </div>
                        <div class="feedback-grid">
                            <div class="feedback-item">
                                <h5>Word Count</h5>
                                <span class="feedback-value" id="word-count">0 words</span>
                            </div>
                            <div class="feedback-item">
                                <h5>Paragraphs</h5>
                                <span class="feedback-value" id="para-count">0</span>
                            </div>
                            <div class="feedback-item">
                                <h5>Transition Words</h5>
                                <span class="feedback-value" id="trans-count">0 used</span>
                            </div>
                        </div>
                        <div class="feedback-item" style="margin-top: 20px;">
                            <h5>Suggestions</h5>
                            <ul class="suggestions-list" id="suggestions-list">
                                <!-- Suggestions will appear here -->
                            </ul>
                        </div>
                    </div>
                `
            }
        }
    };

    // Navigation Logic
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const target = btn.dataset.target;
            loadModule(target);
        });
    });

    function loadModule(moduleId) {
        const moduleData = modules[moduleId];
        if (!moduleData) return;

        // Construct Module HTML
        let sidebarHtml = moduleData.menu.map((item, index) =>
            `<button class="sidebar-btn ${index === 0 ? 'active' : ''}" data-section="${item.id}">${item.label}</button>`
        ).join('');

        let contentHtml = Object.keys(moduleData.content).map((key, index) =>
            `<div id="${key}" class="panel-section ${index === 0 ? 'active' : ''}">${moduleData.content[key]}</div>`
        ).join('');

        const html = `
            <div class="module-header">
                <h2 class="module-title">${moduleData.title}</h2>
            </div>
            <div class="content-grid">
                <aside class="sidebar-menu">
                    ${sidebarHtml}
                </aside>
                <section class="main-panel">
                    ${contentHtml}
                </section>
            </div>
        `;

        contentArea.innerHTML = html;

        // Attach Sidebar Event Listeners
        attachSidebarListeners();

        // Special handling for Writing Lab
        if (moduleId === 'writing') {
            attachWritingListeners();
        }
    }

    function attachSidebarListeners() {
        const sidebarBtns = document.querySelectorAll('.sidebar-btn');
        const sections = document.querySelectorAll('.panel-section');

        sidebarBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update sidebar active state
                sidebarBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Show target section
                const targetId = btn.dataset.section;
                sections.forEach(section => {
                    section.classList.remove('active');
                    if (section.id === targetId) {
                        section.classList.add('active');
                    }
                });
            });
        });
    }

    function attachWritingListeners() {
        const analyzeBtn = document.getElementById('analyze-btn');
        const textarea = document.getElementById('essay-input');
        const feedbackPanel = document.getElementById('feedback-panel');
        const scoreDisplay = document.getElementById('score-display');
        const wordCountDisplay = document.getElementById('word-count');
        const paraCountDisplay = document.getElementById('para-count');
        const transCountDisplay = document.getElementById('trans-count');
        const suggestionsList = document.getElementById('suggestions-list');

        analyzeBtn.addEventListener('click', () => {
            const text = textarea.value.trim();
            if (!text) {
                alert("Please enter some text to analyze.");
                return;
            }

            // Analysis Logic
            const words = text.split(/\s+/).filter(w => w.length > 0);
            const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 0);

            // Transition words list (simplified)
            const transitions = [
                'however', 'furthermore', 'moreover', 'consequently', 'therefore',
                'thus', 'hence', 'similarly', 'likewise', 'conversely', 'nevertheless',
                'in addition', 'on the other hand', 'in conclusion', 'ultimately'
            ];

            let transitionCount = 0;
            const lowerText = text.toLowerCase();
            transitions.forEach(t => {
                if (lowerText.includes(t)) transitionCount++;
            });

            // Scoring Logic (Heuristic)
            let score = 3; // Base score
            if (words.length > 300) score += 1;
            if (words.length > 600) score += 1;
            if (paragraphs.length >= 3) score += 1;
            if (transitionCount > 3) score += 1;
            if (score > 7) score = 7;

            // Generate Suggestions
            let suggestions = [];
            if (words.length < 300) suggestions.push("Try to expand your essay. A standard IB essay is usually 600-800+ words.");
            if (paragraphs.length < 3) suggestions.push("Structure your essay with at least an Introduction, Body, and Conclusion.");
            if (transitionCount < 2) suggestions.push("Use more transition words (e.g., 'However', 'Furthermore') to improve flow.");
            if (transitionCount > 0 && paragraphs.length >= 3 && words.length > 300) suggestions.push("Good structure! Focus on deepening your analysis of specific evidence.");

            // Update UI
            wordCountDisplay.textContent = `${words.length} words`;
            paraCountDisplay.textContent = paragraphs.length;
            transCountDisplay.textContent = `${transitionCount} used`;
            scoreDisplay.textContent = `IB Score: ~${score}/7`;

            suggestionsList.innerHTML = suggestions.map(s => `<li>${s}</li>`).join('');
            feedbackPanel.style.display = 'block';
            feedbackPanel.scrollIntoView({ behavior: 'smooth' });
        });
    }
});

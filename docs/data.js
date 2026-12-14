/* Edit content here; the Japanese and English sites share this one data file. */
(()=>{
const c=(id,label)=>`(<a class="cite-link" href="https://doi.org/${id}" target="_blank" rel="noopener">${label}</a>)`;
const names=[
 ['M1','窪田 虎太朗','Kotaro Kubota','長崎県野母変成岩類に産する緑泥石–アクチノ閃石片岩の変形機構','Deformation mechanisms of chlorite–actinolite schist from the Nomo metamorphic rocks, western Kyushu, Japan.'],
 ['M1','山田 芽依','Mei Yamada','低温型蛇紋岩を用いた高圧変形実験','High-pressure deformation experiments on low-temperature serpentinite.'],
 ['B4','大岩 諒那','Ryona Oiwa','紀伊半島の四万十帯における蛇紋岩の炭酸塩化過程','Carbonation processes of serpentinite in the Shimanto Belt, Kii Peninsula, Japan.'],
 ['B4','下賀 萌生','Mei Shimoga','緑泥石–アクチノ閃石片岩を用いた高圧変形実験','High-pressure deformation experiments on chlorite–actinolite schist.'],
 ['B4','高田 直希','Naoki Takada','長崎県野母変成岩類における交代岩の形成過程','Formation of metasomatic rocks in the Nomo metamorphic rocks, western Kyushu, Japan.'],
 ['B4','齊藤 創太','Sota Saito','長崎県野母変成岩類の泥質片岩に含まれる石英の変形機構','Deformation mechanisms of quartz in pelitic schists from the Nomo metamorphic rocks, western Kyushu, Japan.'],
 ['B3','宇田川 美希','Miki Udagawa','',''],
 ['B3','吉良 一乃進','Ichinoshin Kira','',''],
 ['B3','春田 修希','Naoki Haruta','',''],
 ['B3','橋本 恭介','Kyosuke Hashimoto','','']
];
const research=[
{no:'01',title:'Birth and Evolution of Subduction Plate Boundaries',jaTitle:'沈み込みプレート境界の誕生と進化',
 ja:[
 `沈み込み帯が生まれるためには、強い海洋プレート同士の境界に、変形を集中させる十分に弱い領域が必要です。私たちは、オフィオライトに保存された天然の初期沈み込み帯と高圧変形実験を組み合わせ、プレート境界がどのように形成され、その弱さがどのように維持されるのかを調べています。`,
 `かんらん岩を模擬した試料（かんらん石＋斜方輝石）を用いた高圧摩擦実験では、水の存在下で変形が進むと、斜方輝石の水和反応によって弱い含水鉱物である滑石が生成し、試料強度が約1桁低下することを示しました（図2）。この結果から、海洋リソスフェア内部の断層帯に海水が浸透し、変形と同時に水和反応が進行することが、沈み込み開始に必要な弱い剪断帯の形成に重要であると考えています（<a class="cite-link" href="https://doi.org/10.1038/ncomms12550" target="_blank" rel="noopener">Hirauchi et al., 2016</a>）。`,
 `さらに現在、フィリピン西部の中央パラワン・オフィオライトにおいて、かつての海嶺が圧縮場に転じ、沈み込み帯へと発達した過程を記録する基底かんらん岩を研究しています。微細構造観察と主要・微量元素組成分析から、スラブ由来流体の浸透に伴うCa角閃石の析出と相混合がかんらん石の細粒化を促し、変形機構が転位クリープから粒径依存型流動（拡散クリープ）へ移行したことが分かりました。さらに冷却が進むと、滑石・緑泥石・アンチゴライトなどの弱い含水フィロケイ酸塩が網目状に発達し、圧力溶解と摩擦すべりを組み合わせた摩擦–粘性流動によって変形が局在化しました。これらの流体に駆動された二段階の弱化が、冷却によるプレート境界の強化を抑え、沈み込みを持続させたと考えています（Hirauchi et al., in revision）。`,
 `こうした研究から、若い沈み込み帯がどのように自立的なプレート境界へ成長するのかを明らかにすることを目指しています。`
 ],
 en:[
 `Subduction can initiate only if deformation becomes localized along a sufficiently weak boundary between otherwise strong oceanic plates. We investigate how such plate boundaries form and how their weakness is maintained by combining studies of exhumed nascent subduction zones with high-pressure deformation and friction experiments.`,
 `High-pressure friction experiments on peridotite gouges composed of olivine and orthopyroxene showed that deformation in the presence of water promotes hydration of orthopyroxene and the formation of mechanically weak talc, resulting in an approximately order-of-magnitude reduction in strength. These results suggest that seawater infiltration into faults within the oceanic lithosphere, coupled with syn-deformational hydration reactions, can generate the weak shear zones required for subduction initiation ${c('10.1038/ncomms12550','Hirauchi et al., 2016')}.`,
 `Our current field-based work focuses on basal peridotites of the central Palawan Ophiolite, western Philippines, which preserve the evolution of a former spreading ridge into a nascent subduction plate boundary. Microstructural and mineralogical observations indicate that precipitation of Ca-amphibole and phase mixing during infiltration of slab-derived fluids promoted olivine grain-size reduction and a transition from dislocation creep to grain-size-sensitive (diffusion) creep. With further cooling, interconnected networks of weak hydrous phyllosilicates, including talc, chlorite, and antigorite, developed and localized frictional–viscous deformation. These two stages of fluid-assisted weakening counteracted cooling-related strengthening of the plate interface and helped sustain subduction (Hirauchi et al., in revision).`,
 `Through these studies, we aim to understand how newly formed subduction zones evolve into mature, self-sustaining plate boundaries.`
 ]},
{no:'02',title:'Fluid–Rock Reactions and Rheological Weakening',jaTitle:'流体–岩石反応とレオロジー弱化',
 ja:[
 `沈み込み帯では、スラブから放出された流体が周囲の岩石と反応し、新たな鉱物を形成します。こうした流体–岩石反応は鉱物組成を変化させるだけでなく、岩石の強度やすべり特性を大きく変え、変形を狭い剪断帯へ集中させる可能性があります。私たちは、天然の反応帯の野外・微細構造観察と変形実験を組み合わせ、化学反応によって新たに生成した鉱物がプレート境界の力学特性をどのように変えるのかを研究しています。`,
 `アンチゴライト蛇紋岩と石英の混合試料を用いた熱水摩擦実験では、300–500 °Cで交代作用が進行すると滑石が生成し、変形の進行とともに滑石に富む剪断帯が発達して大きな歪弱化が生じることを示しました。滑石の生成量が少量であっても、それが連結した剪断帯を形成すると、岩石全体の強度が滑石の低い摩擦強度に近づきます（図3）。この結果は、反応生成物の量だけでなく、その空間的なつながり方が剪断帯の強度を支配することを示しています（<a class="cite-link" href="https://doi.org/10.1130/G33552.1" target="_blank" rel="noopener">Hirauchi et al., 2013</a>）。`,
 `一方、米国カリフォルニア州のFranciscan Complexに露出する蛇紋岩と泥質岩の境界では、交代作用によって蛇紋岩側に滑石片岩、泥質岩側にトレモラ閃石片岩が形成され、天然の延性剪断帯を構成しています（図4）。これらの岩石を用いた熱水摩擦実験から、特に滑石片岩は非常に低い摩擦係数をもち、実験したすべての条件で速度強化を示すことが分かりました。これらの結果は、交代作用による滑石の生成がプレート境界の強度を低下させるとともに、安定したすべりを促進する可能性を示しています（<a class="cite-link" href="https://doi.org/10.1016/j.epsl.2019.115967" target="_blank" rel="noopener">Hirauchi et al., 2020</a>）。`,
 `このように私たちは、流体–岩石反応を単なる鉱物組成の変化ではなく、プレート境界の強度、変形の局在化、そして地震性・非地震性すべりの様式そのものを変化させる過程として捉えています。`
 ],
 en:[
 `Fluids released from subducting slabs react with surrounding rocks and produce new minerals. Such fluid–rock reactions not only modify mineral assemblages, but can fundamentally change rock strength and slip behavior and localize deformation into narrow shear zones. We combine geological and microstructural observations of natural reaction zones with deformation and friction experiments to determine how newly formed reaction products modify the mechanical properties of plate boundaries.`,
 `Hydrothermal friction experiments on antigorite–quartz mixtures showed that Si-metasomatism at 300–500 °C produces talc during deformation. Progressive reaction leads to the formation of interconnected, talc-rich shear surfaces and pronounced strain weakening. Even when the total amount of talc is small, an interconnected talc network can reduce the bulk strength toward that of talc itself, demonstrating that the spatial connectivity of reaction products is as important as their abundance ${c('10.1130/G33552.1','Hirauchi et al., 2013')}.`,
 `We have also investigated a serpentinite–argillite contact in the Franciscan Complex, California, where metasomatic reactions produced talc schist on the serpentinite side and tremolite schist on the argillite side, forming a natural ductile shear zone. Hydrothermal friction experiments showed that the talc schist has very low friction and remains velocity strengthening under all conditions tested. Thus, Si-metasomatism can both weaken a plate-boundary shear zone and promote stable sliding ${c('10.1016/j.epsl.2019.115967','Hirauchi et al., 2020')}.`,
 `Through these studies, we view fluid–rock reaction not simply as a mineralogical process, but as a mechanism capable of reorganizing the strength, localization of deformation, and seismic or aseismic slip behavior of plate boundaries.`
 ]},
{no:'03',title:'Slow Earthquakes in Fluid-Overpressured Shear Zones',jaTitle:'高間隙流体圧剪断帯におけるスロー地震',
 ja:[
 `深部低周波微動やスロースリップなどのスロー地震は、通常の地震とは異なる時間スケールですべりが進行する現象で、暖かい沈み込み帯では巨大地震発生域の深部側で繰り返し発生します（図5A）。私たちは、極めて高い間隙流体圧のもとで岩石がどのように破壊し、その後どのように封鎖・変形して次の破壊に至るのかという物質科学的な観点から、スロー地震の発生機構を研究しています。`,
 `四国の三波川帯に露出する前弧マントルウェッジ起源のアンチゴライト蛇紋岩剪断帯では、静岩圧を超える高い間隙流体圧のもとで、伸張破壊と伸張–剪断破壊が繰り返され、多数の割れ目からなるfault–fracture mesh構造が形成されていたことを明らかにしました（図6）。破壊による流体圧の低下後にはアンチゴライトが割れ目を封鎖し、間隙流体圧が再び上昇して次の破壊に至るというサイクルが推定されます。また、流体圧が相対的に低下した時期には、アンチゴライトが結晶塑性変形して加速した粘性流動を担った可能性があります。これらの破壊と粘性変形の繰り返しが、深部低周波微動とスロースリップにそれぞれ対応していたと考えています（図5B, C; <a class="cite-link" href="https://doi.org/10.1016/j.epsl.2021.117232" target="_blank" rel="noopener">Hirauchi et al., 2021</a>）。`,
 `さらに、アンチゴライト蛇紋岩の高圧変形実験では、間隙流体圧が高くなるにつれて岩石強度が低下し、少数の長大な断層面に集中した摩擦すべりから、試料全体にfault–fracture meshが形成される変形へ移行することを確認しました。この結果から、流体過圧状態の厚い蛇紋岩剪断帯内部で多数の脆性破壊が同時発生することによって深部低周波微動が生じ、その後の熱水鉱物による割れ目の封鎖が微動の再来間隔を制御するモデルを提案しています（<a class="cite-link" href="https://doi.org/10.1038/s43247-025-02159-7" target="_blank" rel="noopener">Hirauchi et al., 2025</a>）。`,
 `最近では、関東山地の三波川帯に露出する樋口蛇紋岩体を対象に、CO₂に富む流体の浸透に伴う炭酸塩化作用と剪断帯の変形過程を調べています。高間隙流体圧下での破壊後には、クリソタイル、滑石、炭酸塩鉱物が割れ目を封鎖し、これらの鉱物が溶解–沈殿クリープによる粘性変形を担っていたことが分かりました。その後、CO₂とCaに富む高流量の外来流体が浸透し、大規模なドロマイト脈が形成されました（図7）。ドロマイトに富む剪断脈と引張脈が相互に切り合う産状と古応力解析から、これらの脈の形成過程では、最大主応力軸（σ₁）と最小主応力軸（σ₃）が入れ替わるような応力場の変動が生じていたと考えられます。これらの結果は、流体の供給量や組成が破壊様式、鉱物沈殿、剪断帯のレオロジーを大きく変化させるとともに、応力場の変動を伴う脈形成の履歴を記録していることを示しています（<a class="cite-link" href="https://doi.org/10.1029/2025JB033329" target="_blank" rel="noopener">Hirauchi et al., 2026</a>）。`,
 `これらの研究を通して、間隙流体圧の変動、脆性破壊、鉱物沈殿、粘性変形が結びついた一連のサイクルが、深部低周波微動やスロースリップをどのように生み出すのかを明らかにすることを目指しています。`
 ],
 en:[
 `Slow earthquakes, including tectonic tremor and slow slip, occur over timescales very different from ordinary earthquakes and repeatedly take place downdip of the megathrust seismogenic zone in warm subduction systems. We investigate their origin from a material-science perspective, asking how rocks fail under extremely high pore-fluid pressures, how the resulting fractures seal and deform, and how these processes prepare the shear zone for renewed failure.`,
 `In an antigorite serpentinite shear zone derived from the forearc mantle wedge and exposed in the Sanbagawa belt of Shikoku, southwest Japan, we documented repeated extensional and extensional–shear failure under supra-lithostatic pore-fluid pressures, producing a distributed fault–fracture mesh. Following failure and a transient decrease in fluid pressure, antigorite precipitation sealed the fractures and allowed pore-fluid pressure to rebuild toward the next failure event. During relatively lower-pressure stages, antigorite aggregates may also have accommodated accelerated viscous deformation. We interpret these alternating brittle and viscous processes as a geological record potentially related to tectonic tremor and slow slip ${c('10.1016/j.epsl.2021.117232','Hirauchi et al., 2021')}.`,
 `High-pressure deformation experiments on water-bearing serpentinite further showed that increasing pore-fluid pressure lowers rock strength and changes deformation from frictional sliding on a few discrete faults to distributed extensional and extensional–shear fracturing. These results led us to propose that simultaneous brittle failures throughout a fluid-overpressured serpentinite shear zone can generate bursts of tectonic tremor, whereas subsequent hydrothermal sealing helps control their recurrence interval ${c('10.1038/s43247-025-02159-7','Hirauchi et al., 2025')}.`,
 `More recently, we have studied the Higuchi serpentinite body in the Sanbagawa belt of the Kanto Mountains, central Japan, where CO₂-rich fluids produced repeated fracturing, sealing by chrysotile, talc, and carbonate minerals, and subsequent viscous deformation by dissolution–precipitation creep. Later infiltration of high-flux, CO₂- and Ca-rich external fluids produced large-scale dolomite veins ${c('10.1029/2025JB033329','Hirauchi et al., 2026')}. These observations show that variations in fluid flux and composition can fundamentally change failure style, mineral precipitation, and shear-zone rheology.`,
 `Through these studies, we aim to understand how coupled cycles of pore-fluid pressure change, brittle failure, mineral precipitation, and viscous flow generate tectonic tremor and slow-slip behavior.`
 ]},
{no:'04',title:'Brittle–Viscous Transition of Hydrous Minerals at Subduction Plate Boundaries',jaTitle:'沈み込みプレート境界における含水鉱物の脆性–粘性遷移',
 ja:[
 `沈み込みプレート境界には、アンチゴライト、角閃石、緑泥石などの含水鉱物が広く存在します。これらの鉱物は、温度・圧力・流体条件・変形速度によって、脆性破壊、摩擦すべり、転位クリープ、粒界すべり、溶解–沈殿クリープなど異なる変形機構を示します。私たちは高圧変形実験、微細構造観察、結晶方位解析を組み合わせ、プレート境界を構成する含水鉱物が、どの条件で脆性的に破壊し、どの条件で粘性的に流動するのかを調べています。`,
 `アンチゴライト蛇紋岩を前弧マントルウェッジに相当する圧力・温度条件で変形させた高圧変形実験では、温度上昇に伴って、粒内・粒間の微小破壊が卓越する変形から、粒子破砕やキンクを伴って剪断帯へ変形が局在化する準脆性変形へと移行しました。同時に、転位すべりや粒界すべりなどの結晶塑性過程の寄与が増加します。一方、準脆性領域ではアンチゴライト蛇紋岩とかんらん岩の強度差は2倍未満であり、アンチゴライトを含むというだけでは、必ずしも極端に弱いプレート境界が形成されないことも分かりました（<a class="cite-link" href="https://doi.org/10.1016/j.jsg.2020.104151" target="_blank" rel="noopener">Hirauchi et al., 2020</a>）。`,
 `現在は、長崎県の野母変成岩類から採取した緑泥石–アクチノ閃石片岩を用いて、封圧0.4–1.0 GPa、温度300–600 °Cにおける高圧変形実験を行っています（Hirauchi et al., in prep.）。実験では、温度上昇とともに試料が弱化し、300–400 °Cでの分散した変形から、500–600 °CではY面およびR1面などの剪断帯へ歪が局在化しました。角閃石粒子では脆性破壊と転位クリープが共存し、高温ほど(100)[001]すべりの寄与が増加します。一方、速度ステップ実験ではすべての条件で速度強化を示し、流体を加えていない条件では、緑泥石–アクチノ閃石片岩はかんらん岩よりも系統的に弱いわけではありませんでした。`,
 `これは、天然の緑泥石–アクチノ閃石片岩が流体存在下で溶解–沈殿クリープによって大きな粘性歪を担っているという観察と対照的です。天然では、地質学的時間スケールにわたる流体を介した物質移動が岩石を大きく弱化させる可能性があり、含水鉱物の種類だけでなく、流体の有無と変形の時間スケールがプレート境界のレオロジーを決定すると考えています。`,
 `こうした天然岩石と高圧変形実験の比較から、含水鉱物が支配するプレート境界において、安定な粘性流動、スロースリップ、地震性破壊の間を隔てる物理条件を明らかにすることを目指しています。`
 ],
 en:[
 `Hydrous minerals such as antigorite, amphibole, and chlorite are widespread along subduction plate boundaries. Depending on temperature, pressure, fluid availability, and deformation rate, these minerals can deform by brittle fracturing, frictional sliding, dislocation-mediated processes, grain-boundary sliding, or dissolution–precipitation creep. We combine high-pressure deformation experiments with microstructural and crystallographic analyses to determine the conditions under which hydrous minerals at plate boundaries fail brittly or deform viscously.`,
 `High-pressure deformation experiments on antigorite serpentinite under forearc mantle-wedge conditions showed a temperature-dependent change from deformation dominated by distributed inter- and intragranular microcracking toward localized semi-brittle deformation involving comminution and kinking. Crystal-plastic processes, including dislocation glide and grain-boundary sliding, become increasingly important at higher temperatures. However, the strength contrast between antigorite serpentinite and peridotite is less than a factor of two in the semi-brittle regime, indicating that the presence of antigorite alone does not necessarily create an exceptionally weak plate boundary ${c('10.1016/j.jsg.2020.104151','Hirauchi et al., 2020')}.`,
 `Our current experiments focus on chlorite–actinolite schist from the Nomo metamorphic rocks, Nagasaki Prefecture, Japan (Hirauchi et al., in prep.). Experiments at 0.4–1.0 GPa and 300–600 °C show that the rock weakens with increasing temperature and changes from distributed deformation at 300–400 °C to strain localization along Y and R1 shears at 500–600 °C. Amphibole grains record both brittle fracturing and dislocation-mediated deformation, with an increasing contribution from (100)[001] glide at higher temperatures. Nevertheless, rate-stepping experiments consistently show velocity-strengthening behavior, and under conditions without added fluid the chlorite–actinolite schist is not systematically weaker than peridotite.`,
 `This behavior contrasts with natural chlorite–actinolite schists, in which fluid-assisted dissolution–precipitation creep can accommodate large viscous strains over geological timescales (Nishiyama et al., 2023; Yamasaki et al., 2026). We therefore hypothesize that the rheology of hydrous plate-boundary materials is governed not only by mineralogy, but critically by fluid availability and deformation timescale. By comparing natural shear zones with high-pressure experiments, we aim to constrain the physical conditions separating stable viscous flow, transient slow slip, and seismic failure.`
 ]}
];
const news=[
{"id":"nagasaki-fieldwork-2026","date":"2026-12-11","type":"Fieldwork","title":{"ja":"長崎変成岩類の野外地質調査を実施しました","en":"Geological fieldwork on the Nagasaki metamorphic rocks"},"paragraphs":{"ja":["2026年12月5日から11日にかけて、長崎県の野母変成岩類および西彼杵変成岩類を対象に野外地質調査を実施しました。"],"en":["From December 5 to 11, 2026, we conducted geological fieldwork on the Nomo and Nishisonogi metamorphic rocks in Nagasaki Prefecture, Japan."]},"page":"fieldwork","anchor":"#nagasaki-2026","link":{"ja":"調査記録と写真を見る","en":"View fieldwork photographs"}},
{id:'geosoc-2026',date:'2026-09-13',type:'Conference',title:{ja:'日本地質学会第133年学術大会でポスター発表',en:'Poster presentation at the Geological Society of Japan Annual Meeting'},paragraphs:{ja:[`修士1年の<strong>窪田虎太朗</strong>が、日本地質学会第133年学術大会（金沢大学）でポスター発表を行いました。`,`<strong>発表題目：</strong>「スラブ–マントル境界における緑泥石–角閃石片岩からなる粘性剪断帯の発達」`],en:[`<strong>Kotaro Kubota (M1)</strong> presented a poster at the 133rd Annual Meeting of the Geological Society of Japan, held at Kanazawa University.`,`<strong>Presentation title:</strong> “Development of a viscous shear zone composed of chlorite–amphibole schist along the slab–mantle interface”`]},url:'https://pub.confit.atlas.jp/ja/event/geosocjp133/presentation/uIweiPbo-01',link:{ja:'発表概要',en:'Presentation abstract'}},
{id:'geology-2026',date:'2026-08-28',type:'Publication',title:{ja:'Geology誌に共著論文が掲載されました',en:'New publication in Geology'},paragraphs:{ja:[`Thomas Yeo氏らとの共著論文「Coseismic dislocation creep and recrystallization in a shallow carbonate-hosted active fault」が、<em>Geology</em>誌にオンライン公開されました。`],en:[`Our collaborative paper with Thomas Yeo and colleagues, “Coseismic dislocation creep and recrystallization in a shallow carbonate-hosted active fault,” has been published online in <em>Geology</em>.`]},url:'https://doi.org/10.1130/G54968.1',link:{ja:'論文を読む',en:'Read the paper'}},
{id:'jmps-2026',date:'2026-07-29',type:'Publication',title:{ja:'JMPS誌に論文が掲載されました',en:'New publication in JMPS'},paragraphs:{ja:[`平内健一、木村太星、齊藤創太、纐纈佑衣による論文「Raman constraints on peak metamorphic conditions of the Cretaceous Nagasaki metamorphic rocks in the Nomo Peninsula, western Kyushu, Japan」が、<em>Journal of Mineralogical and Petrological Sciences</em>誌にオンライン公開されました。`,`長崎県野母半島の変成岩について、ラマン分光法を用いてピーク変成温度・圧力を推定した研究です。`],en:[`Our paper entitled “Raman constraints on peak metamorphic conditions of the Cretaceous Nagasaki metamorphic rocks in the Nomo Peninsula, western Kyushu, Japan” has been published online in the <em>Journal of Mineralogical and Petrological Sciences</em>.`,`The study constrains peak metamorphic pressure–temperature conditions of the Nagasaki metamorphic rocks using Raman spectroscopy.`]},url:'https://doi.org/10.2465/jmps.260226',link:{ja:'論文を読む',en:'Read the paper'}},
{id:'jpgu-2026',date:'2026-05-25',type:'Conference',title:{ja:'JpGU 2026で口頭発表',en:'Oral presentation at JpGU 2026'},paragraphs:{ja:[`修士1年の<strong>窪田虎太朗</strong>が、日本地球惑星科学連合2026年大会（JpGU 2026）で口頭発表を行いました。`,`<strong>発表題目：</strong>「野母半島長崎変成岩類に分布する緑泥石–角閃石片岩における粒径に依存した角閃石の変形機構の遷移」`],en:[`<strong>Kotaro Kubota (M1)</strong> gave an oral presentation at the Japan Geoscience Union Meeting 2026 (JpGU 2026).`,`<strong>Presentation title:</strong> “Transition of deformation mechanisms of amphibole depending on grain size in chlorite–amphibole schist from the Nagasaki metamorphic rocks, Nomo Peninsula, Japan”`]},url:'https://pub.confit.atlas.jp/en/event/jpgu2026/presentation/SMP31-01',link:{ja:'発表概要',en:'Presentation abstract'}},
{id:'jgr-2026',date:'2026-05-22',type:'Publication',title:{ja:'JGR: Solid Earth誌に論文が掲載されました',en:'New publication in JGR: Solid Earth'},paragraphs:{ja:[`平内健一らによる論文「Fracture-mediated carbonation and deformation cycles in a fossil forearc mantle wedge serpentinite shear zone」が、<em>Journal of Geophysical Research: Solid Earth</em>誌に掲載されました。`,`関東山地の樋口蛇紋岩体を対象に、流体過圧下での破壊、炭酸塩化作用、粘性変形の繰り返しを明らかにした研究です。`],en:[`Our paper entitled “Fracture-mediated carbonation and deformation cycles in a fossil forearc mantle wedge serpentinite shear zone” has been published in <em>Journal of Geophysical Research: Solid Earth</em>.`,`The study investigates repeated fluid-driven fracturing, carbonation, and viscous deformation in the Higuchi serpentinite body, Kanto Mountains, Japan.`]},url:'https://doi.org/10.1029/2025JB033329',link:{ja:'論文を読む',en:'Read the paper'}},
{id:'peps-2026',date:'2026-05-21',type:'Publication',title:{ja:'Progress in Earth and Planetary Science誌に共著論文が掲載されました',en:'New publication in Progress in Earth and Planetary Science'},paragraphs:{ja:[`小原泰彦氏らとの共著論文「Melt-poor spreading in the Shikoku back-arc basin: widespread occurrence of oceanic core complexes and associated features」が、<em>Progress in Earth and Planetary Science</em>誌に掲載されました。`,`四国海盆に広く分布する海洋コアコンプレックスを調べ、マグマ供給の乏しい背弧海盆の拡大過程を明らかにした研究です。`],en:[`Our collaborative paper with Yasuhiko Ohara and colleagues, “Melt-poor spreading in the Shikoku back-arc basin: widespread occurrence of oceanic core complexes and associated features,” has been published in <em>Progress in Earth and Planetary Science</em>.`,`The study reveals the widespread development of oceanic core complexes associated with magma-poor spreading in the Shikoku Basin.`]},url:'https://doi.org/10.1186/s40645-026-00818-7',link:{ja:'論文を読む',en:'Read the paper'}},
{id:'kakenhi-2026',date:'2026-04-01',type:'Grant',title:{ja:'科学研究費助成事業 基盤研究（B）に採択されました',en:'New JSPS KAKENHI research grant'},paragraphs:{ja:[`科学研究費助成事業 基盤研究（B）に、研究課題「間隙水圧変動に規定される深部スロー地震発生メカニズムの実験的解明」（研究代表者：平内健一）が採択されました。`,`研究期間：2026～2029年度　／　課題番号：26K00808`],en:[`Our project “Experimental investigation of deep slow-earthquake generation mechanisms governed by pore-fluid pressure fluctuations” has been awarded a JSPS Grant-in-Aid for Scientific Research (B).`,`Principal Investigator: Ken-ichi Hirauchi　/　Project Period: FY2026–FY2029　/　Grant Number: 26K00808`]},url:'https://kaken.nii.ac.jp/ja/grant/KAKENHI-PROJECT-26K00808/',link:{ja:'科研費課題情報',en:'Grant details'}}
];
const profile={
 education:[
 {date:{ja:'2003年4月 – 2008年3月',en:'Apr. 2003 – Mar. 2008'},text:{ja:'筑波大学大学院生命環境科学研究科 地球進化科学専攻 一貫制博士課程 修了',en:'Ph.D. Program in Earth Evolution Sciences, Graduate School of Life and Environmental Sciences, University of Tsukuba, Japan'},extra:{ja:'博士（理学）（2008年3月取得）',en:'Ph.D. (Science), March 2008'}},
 {date:{ja:'1999年4月 – 2003年3月',en:'Apr. 1999 – Mar. 2003'},text:{ja:'日本大学文理学部地球システム科学科 卒業',en:'Department of Geosystem Sciences, College of Humanities and Sciences, Nihon University, Japan'},extra:{ja:'',en:'B.Sc., March 2003'}}
 ],
 appointments:[
 ['2026年4月 – 現在','Apr. 2026 – Present','静岡大学理学部 教授','Professor, Faculty of Science, Shizuoka University, Japan'],
 ['2020年4月 – 2026年3月','Apr. 2020 – Mar. 2026','静岡大学大学院理学研究科 准教授','Associate Professor, Graduate School of Science, Shizuoka University, Japan'],
 ['2015年4月 – 2020年3月','Apr. 2015 – Mar. 2020','静岡大学大学院理学研究科 講師','Lecturer, Graduate School of Science, Shizuoka University, Japan'],
 ['2013年6月 – 2015年3月','Jun. 2013 – Mar. 2015','静岡大学大学院理学研究科 助教','Assistant Professor, Graduate School of Science, Shizuoka University, Japan'],
 ['2013年4月 – 2013年5月','Apr. 2013 – May 2013','京都大学大学院人間・環境学研究科 特定研究員','Program-Specific Researcher, Graduate School of Human and Environmental Studies, Kyoto University, Japan'],
 ['2012年4月 – 2013年3月','Apr. 2012 – Mar. 2013','京都大学大学院人間・環境学研究科 研究員','Researcher, Graduate School of Human and Environmental Studies, Kyoto University, Japan'],
 ['2008年4月 – 2012年3月','Apr. 2008 – Mar. 2012','広島大学大学院理学研究科 日本学術振興会特別研究員（PD）','JSPS Postdoctoral Research Fellow (PD), Graduate School of Science, Hiroshima University, Japan'],
 ['2007年4月 – 2008年3月','Apr. 2007 – Mar. 2008','筑波大学大学院生命環境科学研究科 日本学術振興会特別研究員（DC2）','JSPS Research Fellow (DC2), Graduate School of Life and Environmental Sciences, University of Tsukuba, Japan']
 ],
 visiting:[['2011年4月 – 2012年2月','Apr. 2011 – Feb. 2012','ユトレヒト大学 地球科学部 客員研究員（オランダ）','Visiting Researcher, Faculty of Geosciences, Utrecht University, the Netherlands']],
 awards:[['2017年9月','September 2017','日本地質学会 柵山雅則賞','Masanori Sakuyama Award, Geological Society of Japan']],
 grants:[
 ['2026–2029年度','2026–2029','基盤研究（B）','Grant-in-Aid for Scientific Research (B), JSPS','間隙水圧変動に規定される深部スロー地震発生メカニズムの実験的解明','Experimental investigation of deep slow-earthquake generation mechanisms governed by pore-fluid pressure fluctuations',{
   number:'26K00808',
   url:'https://kaken.nii.ac.jp/ja/grant/KAKENHI-PROJECT-26K00808/'
 }],
 ['2024–2025年度','FY2024–FY2025','学術変革領域研究（A）（公募研究）','Grant-in-Aid for Transformative Research Areas (A)','スラブ起源流体組成下の高温高圧変形実験から探るスロー地震断層の運動像','Slip behavior of slow-earthquake faults investigated through high-pressure and high-temperature deformation experiments under slab-derived fluid compositions',{number:'24H01026',url:'https://kaken.nii.ac.jp/ja/grant/KAKENHI-PUBLICLY-24H01026/'}],
 ['2022–2025年度','FY2022–FY2025','基盤研究（B）','Grant-in-Aid for Scientific Research (B)','深部スロー地震の発生周期を支配する蛇紋岩の破壊・溶解析出に関する実験的研究','Experimental investigation of serpentinite fracturing and dissolution–precipitation processes controlling the recurrence of deep slow earthquakes',{number:'23K22591',url:'https://kaken.nii.ac.jp/ja/grant/KAKENHI-PROJECT-23K22591/'}],
 ['2022–2023年度','FY2022–FY2023','学術変革領域研究（A）（公募研究）','Grant-in-Aid for Transformative Research Areas (A)','深部スロー地震断層のレオロジー不均質性に対する岩石・流体相互作用の影響','Effects of fluid–rock interactions on rheological heterogeneity in deep slow-earthquake fault zones',{number:'22H05301',url:'https://kaken.nii.ac.jp/ja/grant/KAKENHI-PUBLICLY-22H05301/'}],
 ['2019–2021年度','FY2019–FY2021','基盤研究（C）','Grant-in-Aid for Scientific Research (C)','海洋マントルの加水反応がプレート沈み込み開始に与える影響の解明','Effects of hydration reactions in the oceanic mantle on subduction initiation',{number:'19K04015',url:'https://kaken.nii.ac.jp/ja/grant/KAKENHI-PROJECT-19K04015/'}],
 ['2019–2020年度','FY2019–FY2020','新学術領域研究（研究領域提案型）（公募研究）','Grant-in-Aid for Scientific Research on Innovative Areas','マントルウェッジ蛇紋岩の準脆性流動と深部スロー地震の関連性','Semi-brittle deformation of mantle-wedge serpentinite and its relationship to deep slow earthquakes',{number:'19H04624',url:'https://kaken.nii.ac.jp/ja/grant/KAKENHI-PUBLICLY-19H04624/'}],
 ['2013–2015年度','FY2013–FY2015','若手研究（B）','Grant-in-Aid for Young Scientists (B)','沈み込み帯物質の摩擦実験によるスロー地震の発生機構の解明','Generation mechanisms of slow earthquakes investigated through friction experiments on subduction-zone materials',{number:'25800279',url:'https://kaken.nii.ac.jp/ja/grant/KAKENHI-PROJECT-25800279/'}]
 ],
 service:[['2025年1月 – 現在','Jan. 2025 – Present','Earth, Planets and Space 編集委員','Editorial Board Member, Earth, Planets and Space'],['2019年度 – 現在','2019 – Present','日本地質学会 代議員','Delegate, Geological Society of Japan']],
 memberships:[{ja:'日本地質学会',en:'Geological Society of Japan'},{ja:'American Geophysical Union（AGU）',en:'American Geophysical Union (AGU)'}]
};
const researchOverview={
  "ja": {
    "title": "沈み込みプレート境界層の物質科学的進化",
    "paragraphs": [
      "沈み込み帯は、海洋プレートが別のプレートの下へと沈み込む場所であり、巨大地震やスロー地震をはじめとする多様なテクトニック活動が生じる場です。プレートの沈み込みが長期的に継続するためには、強固な海洋リソスフェアの一部に変形が集中し、周囲よりも力学的に弱いプレート境界が形成・維持される必要があります。こうしたプレート境界の形成と進化には、流体の浸透やそれに伴う鉱物反応、そして岩石の変形が深く関わっていると考えられています。",
      "私たちは、「沈み込みはどのように始まり、プレート境界はどのように弱化するのか」「成熟した沈み込み帯において、地震性すべり・スロースリップ・粘性流動はどのような仕組みで生じるのか」という課題に取り組んでいます。特に、流体と岩石の相互作用に着目し、鉱物反応に伴う変形の局所化や間隙流体圧の変動が、プレート境界の力学的性質をどのように変えるのかを明らかにすることを目指しています。",
      "本研究室では、天然の剪断帯を対象とした野外調査・微細構造解析と、地下深部の条件を再現する高圧変形・摩擦実験を組み合わせて研究を進めています。天然岩石に残された変形と反応の記録を読み解くとともに、実験によって岩石の力学特性を定量的に評価します。さらに、これらの知見を物理モデルと結びつけることで、沈み込みプレート境界の誕生から成熟に至る進化過程を統一的に理解することを目指しています。"
    ],
    "caption": "沈み込みプレート境界層の形成と進化を示す概念図。",
    "abbreviations": "略号：SZ＝地震発生帯、ETS＝深部低周波微動とスロースリップの周期的発生。",
    "transition": "以下では、これらの問題を4つの研究テーマに分けて紹介します。",
    "image": {
      "id": "overview-ja",
      "file": "subduction-boundary-evolution-ja.jpg",
      "width": 4023,
      "height": 1339,
      "title": "沈み込みプレート境界層の形成と進化",
      "alt": "沈み込み開始から初期・成熟段階までのプレート境界の進化を示す3段階の概念図",
      "noImageProcessing": true,
      "number": 1,
      "version": "bb993c6788a0"
    }
  },
  "en": {
    "title": "Material Evolution of Subduction Plate Boundaries",
    "paragraphs": [
      "Subduction zones are regions where an oceanic plate descends beneath another tectonic plate and are sites of diverse tectonic activity, including great earthquakes and slow earthquakes. For subduction to continue over geological timescales, deformation must become localized within the strong oceanic lithosphere, forming and maintaining a plate boundary that is mechanically weaker than the surrounding rocks. Fluid infiltration, associated mineral reactions, and rock deformation are thought to play important roles in the formation and evolution of such plate boundaries.",
      "Our research addresses two fundamental questions: \"How does subduction initiate, and how do plate boundaries weaken?\" and \"What mechanisms govern seismic slip, slow slip, and viscous flow in mature subduction zones?\" We focus particularly on fluid–rock interactions, investigating how strain localization associated with mineral reactions and variations in pore-fluid pressure influence the mechanical properties of subduction plate boundaries.",
      "Our laboratory combines field investigations and microstructural analyses of natural shear zones with high-pressure deformation and friction experiments that reproduce conditions at depth. We examine records of deformation and fluid–rock reactions preserved in natural rocks while quantitatively evaluating the mechanical properties of rocks through laboratory experiments. By integrating these findings with physical models, we aim to develop a unified understanding of the evolution of subduction plate boundaries from their initiation to maturity."
    ],
    "caption": "Schematic model illustrating the formation and evolution of subduction plate boundaries.",
    "abbreviations": "Abbreviations: SZ, seismogenic zone; ETS, episodic tremor and slip.",
    "transition": "The following four research themes address different, interconnected aspects of these processes.",
    "image": {
      "id": "overview-en",
      "file": "subduction-boundary-evolution-en.jpg",
      "width": 4023,
      "height": 1347,
      "title": "Formation and evolution of subduction plate boundaries",
      "alt": "Three-stage schematic of subduction initiation, early-stage subduction and mature subduction",
      "noImageProcessing": true,
      "number": 1,
      "version": "30e030ee27de"
    }
  }
};
window.LAB_DATA={names,research,news,profile,researchOverview};
})();

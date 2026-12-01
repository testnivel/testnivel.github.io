/*
 * Banco do teste de nível Portugués Sin Trampa (A1 → C1).
 * Cada nível: 1 texto (3 perguntas), 1 áudio (3 perguntas) e 5 itens de gramática/vocabulário = 11 itens.
 * Referência de níveis: Quadro Europeu (QECR) e conteúdos dos exames CAPLE (ACESSO A1, CIPLE A2, DEPLE B1,
 * DIPLE B2, DAPLE C1); tarefas com situações reais do dia a dia brasileiro, no estilo do Celpe-Bras.
 * Tamanho aproximado: textos de ~80 (A1) a ~280 palavras (C1); áudios de ~30 s (A1) a ~90 s (C1).
 *
 * Áudio: "arquivo" aponta para a gravação (pasta audio/). Se não existir, a voz do navegador lê "falas".
 * Em cada item, a primeira opção é a correta; a ordem é embaralhada na tela.
 */
window.TEXTOS = {
  a1: { tipo: "Mensaje de WhatsApp", texto:
"Oi, Lucas! Tudo bem? Aqui é a Fernanda, do apartamento. Amanhã eu não estou em casa de manhã, porque trabalho cedo. A chave fica com o porteiro, o seu Antônio. O apartamento é no terceiro andar, número 32. Tem toalhas no armário do quarto e café na cozinha. O supermercado fica na esquina e abre às oito. Qualquer coisa, me manda mensagem. Boa viagem!" },

  a2: { tipo: "Aviso en el edificio", texto:
"Aviso aos moradores\n\nNa próxima terça-feira, dia 12, a água do prédio vai ser desligada das 9h às 14h para a troca da bomba. Pedimos que todos guardem água na véspera.\n\nTambém informamos que, a partir de dezembro, a coleta de lixo reciclável vai ser feita às quartas e aos sábados. O lixo comum continua sendo recolhido todos os dias, às 19h.\n\nLembramos que é proibido deixar bicicletas no corredor. A partir do dia 15, as bicicletas que estiverem fora do bicicletário serão retiradas pela administração.\n\nEm caso de dúvidas, procurem a portaria.\nObrigada,\nRegina, síndica" },

  b1: { tipo: "Noticia", texto:
"Bicicleta ganha espaço, mas ciclistas pedem mais segurança\n\nNos últimos anos, muitas cidades brasileiras investiram em ciclovias, e o número de pessoas que vão de bicicleta para o trabalho cresceu. Para muitos, a bicicleta é mais barata que o ônibus e, em distâncias curtas, até mais rápida que o carro.\n\nApesar disso, os ciclistas ainda reclamam da falta de segurança. Segundo eles, muitos motoristas não respeitam a distância mínima ao ultrapassar e estacionam em cima das ciclovias. Outro problema é a falta de bicicletários nas estações de metrô, o que dificulta combinar a bicicleta com o transporte público.\n\nPara a prefeitura, a solução não passa apenas por construir novas ciclovias. A ideia é investir também em campanhas de educação no trânsito e em fiscalização. \"Não adianta ter quilômetros de ciclovia se as pessoas têm medo de usá-las\", afirmou um representante da secretaria de mobilidade." },

  b2: { tipo: "Correo de una empresa", texto:
"Assunto: Cobrança em duplicidade na fatura de novembro\n\nPrezado cliente,\n\nIdentificamos que, devido a uma falha técnica ocorrida entre os dias 3 e 5 de novembro, algumas cobranças foram processadas em duplicidade. Caso o senhor tenha sido afetado, o valor excedente será estornado automaticamente na próxima fatura, sem necessidade de qualquer ação de sua parte.\n\nRessaltamos que o estorno pode levar até dois ciclos de faturamento para aparecer, a depender da operadora do seu cartão. Se, após esse prazo, o crédito não constar na fatura, solicitamos que entre em contato com a nossa central de atendimento, munido do número do pedido.\n\nAproveitamos para esclarecer que nenhum dado pessoal ou bancário foi exposto em decorrência da falha. Por precaução, no entanto, recomendamos que desconfie de mensagens que solicitem a confirmação de dados por meio de links enviados por SMS ou WhatsApp: a nossa empresa não pede esse tipo de informação por esses canais.\n\nLamentamos o transtorno e agradecemos a compreensão.\n\nAtenciosamente,\nEquipe de Atendimento" },

  c1: { tipo: "Ensayo", texto:
"Costuma-se dizer que o brasileiro é cordial, e a frase quase sempre é entendida como um elogio à simpatia nacional. Mas a cordialidade, no sentido que Sérgio Buarque de Holanda deu à palavra em Raízes do Brasil, de 1936, não é sinônimo de gentileza. Cordial vem do latim cor, coração: trata-se da tendência a agir pelo afeto, para o bem e para o mal.\n\nO \"homem cordial\" seria aquele que tem dificuldade de separar o público do privado. Diante de uma regra impessoal, ele procura um conhecido; diante de uma fila, um jeitinho; diante do Estado, alguém \"de confiança\". A intimidade, que em outros contextos é uma virtude, torna-se um obstáculo quando invade o espaço em que todos deveriam ser tratados da mesma forma.\n\nO próprio autor fez questão de esclarecer que a cordialidade também inclui a inimizade: quem age pelo coração pode tanto acolher quanto excluir. Por isso, ler o conceito como um retrato lisonjeiro é, ironicamente, repetir o mal-entendido que ele tentava desfazer.\n\nQuase um século depois, o debate continua atual. Há quem veja no \"homem cordial\" uma explicação ainda válida para o clientelismo e para a desconfiança nas instituições; há quem considere o conceito generalizante demais para dar conta de um país tão diverso." }
};

window.AUDIOS = {
  a1: { tipo: "Presentación", arquivo: "audio/a1.mp3", falas: [["M",
"Oi! Meu nome é Marcos, eu tenho trinta anos e moro em Salvador, na Bahia. Eu sou professor de música. De manhã, eu dou aula numa escola, e à tarde eu toco violão num restaurante perto da praia. No fim de semana, eu gosto de ir à praia com a minha família e comer acarajé. Eu não gosto muito de frio: pra mim, o melhor mês do ano é janeiro!"]] },

  a2: { tipo: "Mensaje de voz", arquivo: "audio/a2.mp3", falas: [["M",
"Oi, Pedro, é o Marcos. Tudo bem? Olha, te liguei por causa do show de sábado. Infelizmente foi cancelado por causa da chuva, o pessoal da produção achou mais seguro. Mas não se preocupa, porque mudaram pro domingo que vem, no mesmo horário, às oito da noite. Os ingressos continuam valendo, não precisa trocar nada. Ah, e como o show vai ser no domingo, eu pensei da gente jantar antes, ali naquele restaurante japonês do lado do teatro. O que você acha? Me liga quando puder!"]] },

  b1: { tipo: "Audio de WhatsApp a un amigo", arquivo: "audio/b1.mp3", falas: [["M",
"E aí, Rafa, beleza? Então, fui ver aquele apartamento que eu te falei, lá na Vila Madalena. Cara, eu adorei. É pequeno, mas é super bem iluminado, tem uma varandinha e fica a cinco minutos do metrô. O problema é o aluguel: tá um pouco acima do que eu posso pagar, ainda mais com o condomínio, que não tá incluso. Eu conversei com a corretora e ela disse que o proprietário talvez aceite baixar um pouquinho se eu fechar um contrato de dois anos, em vez de um. Eu tô pensando seriamente. Se ele aceitar, eu fecho ainda essa semana, porque apartamento assim nessa região some rapidinho."]] },

  b2: { tipo: "Opinión en una reunión", arquivo: "audio/b2.mp3", falas: [["M",
"Bom, deixa eu só colocar uma coisa aqui. Não é que eu seja contra o home office, longe disso. Pra mim, inclusive, funcionou muito bem: eu ganhei quase duas horas por dia que eu passava no trânsito. O que me incomoda é a forma como a mudança foi feita. A empresa decidiu tudo de uma hora pra outra, sem perguntar nada pra ninguém, e o resultado foi aquela confusão que vocês lembram: gente sem computador, reunião marcada em cima de reunião, ninguém sabendo quem respondia pelo quê. Se tivessem ouvido os funcionários antes, muita dor de cabeça teria sido evitada. Então a minha proposta é simples: antes de qualquer mudança nova, a gente faz uma consulta rápida com as equipes. Não precisa ser nada complicado, um formulário já resolve."]] },

  c1: { tipo: "Charla entre colegas", arquivo: "audio/c1.mp3", falas: [["M",
"Pois é, quem vê o resultado hoje nem imagina, mas esse projeto saiu do papel aos trancos e barrancos. No começo, a verba foi cortada pela metade, dois membros da equipe pediram as contas no mesmo mês e o fornecedor simplesmente sumiu, deixou a gente na mão. Teve uma semana em que eu, sinceramente, achei que não tinha mais jeito. Se não fosse a teimosia da coordenadora, a gente teria jogado a toalha lá no começo. Ela bateu o pé, renegociou o prazo com a diretoria, foi atrás de outro fornecedor e, o mais importante, não deixou o clima da equipe desandar. E olha que ela não é de ficar fazendo discurso motivacional, viu? É muito mais de arregaçar as mangas e dar o exemplo. Hoje, quando alguém fala que o projeto foi um sucesso, eu sempre faço questão de lembrar: o mérito é de quem segurou a barra quando ninguém mais acreditava."]] }
};

// [nivel, seção (L leitura, E escuta, G gramática/vocabulário), ref, contexto, pergunta, opções (1ª correta), explicação]
window.ITENS = [
  // ---------- A1 ----------
  ["A1","L","a1","","¿Quién tiene la llave del apartamento?",["El portero, Antônio.","Fernanda.","Lucas.","El supermercado de la esquina."],"«A chave fica com o porteiro, o seu Antônio»."],
  ["A1","L","a1","","¿Dónde está el apartamento?",["En el tercer piso, número 32.","En el piso 32, número 3.","En la planta baja.","En el segundo piso, número 23."],"«No terceiro andar, número 32». Andar = piso."],
  ["A1","L","a1","","¿Qué hay en la cocina?",["Café.","Toallas.","La llave.","Comida del supermercado."],"Las toallas están en el armario del cuarto; en la cocina hay café."],
  ["A1","E","a1","","¿Cuál es la profesión de Marcos?",["Profesor de música.","Cocinero.","Guía turístico.","Profesor de inglés."],"«Eu sou professor de música»."],
  ["A1","E","a1","","¿Qué hace por la tarde?",["Toca la guitarra en un restaurante.","Da clases en una escuela.","Va a la playa con la familia.","Trabaja en un hotel."],"«À tarde eu toco violão num restaurante». Violão = guitarra."],
  ["A1","E","a1","","¿Por qué enero es su mes favorito?",["Porque no le gusta el frío.","Porque es su cumpleaños.","Porque tiene vacaciones.","Porque hay carnaval."],"«Eu não gosto muito de frio». En Brasil, enero es pleno verano."],
  ["A1","G","","Completa la frase:","Eu ___ argentino, mas moro no Brasil.",["sou","estou","tenho","é"],"Nacionalidad = ser: «eu sou»."],
  ["A1","G","","Completa la frase:","Eu ___ vinte e cinco anos.",["tenho","sou","estou","hei"],"La edad se dice con «ter»: eu tenho 25 anos."],
  ["A1","G","","Completa la frase:","Nós ___ perto da praia. (morar)",["moramos","moremos","mora","moram"],"Presente de «morar» con «nós»: moramos."],
  ["A1","G","","Palabra trampa:","En portugués, <em>oficina</em> significa…",["taller mecánico","oficina, despacho","biblioteca","cocina"],"«Oficina» es taller. Tu oficina de trabajo es el «escritório»."],
  ["A1","G","","En una tienda:","¿Cómo preguntas el precio?",["Quanto custa?","Quanto cuesta?","Qual preço custa?","Quanto é custa?"],"«Quanto custa?» — el verbo es «custar»."],

  // ---------- A2 ----------
  ["A2","L","a2","","¿Qué va a pasar el martes 12?",["El edificio se queda sin agua de 9 a 14 h.","Se corta la luz toda la mañana.","Hay una reunión de vecinos a las 9.","Recogen la basura reciclable."],"«A água… vai ser desligada das 9h às 14h para a troca da bomba»."],
  ["A2","L","a2","","Desde diciembre, ¿cuándo recogen la basura reciclable?",["Los miércoles y los sábados.","Todos los días a las 19 h.","Los martes y los jueves.","Solo los sábados."],"«Coleta de lixo reciclável… às quartas e aos sábados». Quarta = miércoles."],
  ["A2","L","a2","","¿Qué pasa con las bicicletas que estén en el pasillo a partir del día 15?",["La administración las va a retirar.","Los dueños pagan una multa.","Las llevan a la portería.","Nada, solo es una recomendación."],"«Serão retiradas pela administração»."],
  ["A2","E","a2","","¿Por qué cancelaron el concierto?",["Por la lluvia; la producción lo vio más seguro.","Porque el cantante se enfermó.","Porque no vendieron entradas.","Por un problema en el teatro."],"«Foi cancelado por causa da chuva… achou mais seguro»."],
  ["A2","E","a2","","¿Qué pasa con las entradas?",["Siguen valiendo, no hay que cambiarlas.","Hay que cambiarlas en el teatro.","Les devuelven el dinero.","Tienen que comprar otras."],"«Os ingressos continuam valendo, não precisa trocar nada»."],
  ["A2","E","a2","","¿Qué propone Marcos?",["Cenar antes en un restaurante japonés.","Ir al concierto el sábado igual.","Ver el concierto en casa.","Comer después del concierto."],"«Eu pensei da gente jantar antes, ali naquele restaurante japonês»."],
  ["A2","G","","Completa la frase:","Ontem eu ___ ao cinema com meus amigos.",["fui","vou","fue","ia"],"Pasado de «ir» con «eu»: fui. «Fue» no existe en portugués."],
  ["A2","G","","¿Qué significa?","«Estou com fome.»",["Tengo hambre.","Estoy de mal humor.","Tengo frío.","Estoy cansado."],"Las sensaciones van con «estar com»: com fome, com frio, com sono."],
  ["A2","G","","Completa la frase:","Ela gosta ___ dançar forró.",["de","—","a","do"],"«Gostar» siempre pide «de»."],
  ["A2","G","","Palabra trampa:","En portugués, <em>polvo</em> es…",["un pulpo","el polvo, la suciedad","un pollo","un pueblo"],"«Polvo» es pulpo. El polvo de la casa es «poeira»."],
  ["A2","G","","Completa la frase:","Eu moro ___ Rio de Janeiro.",["no","em o","en el","na"],"«Em + o» se contrae: no."],

  // ---------- B1 ----------
  ["B1","L","b1","","Según el texto, ¿qué ventajas tiene la bicicleta?",["Es más barata que el autobús y, en trayectos cortos, más rápida que el coche.","Es más segura que el coche.","Permite viajar gratis en el metro.","Es obligatoria en algunas ciudades."],"«Mais barata que o ônibus e, em distâncias curtas, até mais rápida que o carro»."],
  ["B1","L","b1","","Además de los conductores, ¿qué otro problema mencionan?",["Faltan aparcabicis en las estaciones de metro.","Las ciclovías están mal pintadas.","Las bicicletas son muy caras.","Hay demasiados ciclistas."],"«A falta de bicicletários nas estações de metrô»."],
  ["B1","L","b1","","¿Qué quiere decir la frase final del representante?",["No sirve tener ciclovías si la gente tiene miedo de usarlas.","Ya hay demasiadas ciclovías.","Los ciclistas exageran sus quejas.","Hay que construir más kilómetros de ciclovía."],"«Não adianta…» = no sirve de nada… si las personas tienen miedo."],
  ["B1","E","b1","","¿Qué le gustó del apartamento?",["Es luminoso, tiene balcón y está cerca del metro.","Es grande y tiene garaje.","El alquiler es barato.","Está amueblado."],"«Super bem iluminado, tem uma varandinha e fica a cinco minutos do metrô»."],
  ["B1","E","b1","","¿Cuál es el problema?",["El alquiler es algo caro, y la comunidad no está incluida.","El barrio es peligroso.","El dueño no quiere alquilarlo.","Está lejos del metro."],"«O aluguel tá um pouco acima… ainda mais com o condomínio, que não tá incluso»."],
  ["B1","E","b1","","¿Con qué condición el dueño podría bajar el precio?",["Si firma un contrato de dos años.","Si paga seis meses por adelantado.","Si se muda esta semana.","Si no usa el balcón."],"«Se eu fechar um contrato de dois anos, em vez de um»."],
  ["B1","G","","Completa la frase:","Quando eu ___ mais tempo, vou viajar pelo Nordeste.",["tiver","tenho","tenha","terei"],"«Quando» + futuro do subjuntivo: quando eu tiver."],
  ["B1","G","","¿Cuál suena más natural en Brasil?","Te presentas en una conversación:",["Me chamo Ana.","Chamo-me Ana.","Ana me chamo.","Eu chamo-me Ana."],"En Brasil el pronombre va antes del verbo: «me chamo»."],
  ["B1","G","","Palabra trampa:","Si algo es <em>esquisito</em>, es…",["raro, extraño","delicioso","elegante","caro"],"«Esquisito» es raro. Algo riquísimo es «uma delícia»."],
  ["B1","G","","Completa la frase:","A gente ___ muito no show ontem.",["riu","rimos","riram","ri"],"«A gente» va con el verbo en 3.ª persona del singular."],
  ["B1","G","","Completa la frase:","Ele me contou que ___ muito cansado naquela semana.",["estava","estive","estou","estar"],"Estado descrito en el pasado: imperfeito, «estava»."],

  // ---------- B2 ----------
  ["B2","L","b2","","¿Qué tiene que hacer el cliente afectado, en principio?",["Nada: el reembolso es automático.","Llamar para pedir el reembolso.","Enviar el número del pedido por WhatsApp.","Cancelar la tarjeta."],"«Será estornado automaticamente… sem necessidade de qualquer ação». Estornar = reembolsar."],
  ["B2","L","b2","","¿Y si después de dos ciclos de facturación el crédito no aparece?",["Contactar con atención al cliente con el número del pedido.","Esperar un ciclo más.","Reclamar a la operadora de la tarjeta.","Responder al correo."],"«Solicitamos que entre em contato… munido do número do pedido». Munido de = con, provisto de."],
  ["B2","L","b2","","¿Qué advierte la empresa?",["Que desconfíe de mensajes con enlaces que pidan sus datos.","Que sus datos bancarios fueron expuestos.","Que cambie la contraseña de la tarjeta.","Que el problema puede repetirse en diciembre."],"Recomiendan desconfiar de links por SMS o WhatsApp: la empresa no pide datos por esos canales."],
  ["B2","E","b2","","¿Qué opina del teletrabajo?",["Le funcionó muy bien: ganó casi dos horas al día.","Está en contra.","Prefiere volver a la oficina.","Dice que le dio dolor de cabeza."],"«Não é que eu seja contra… longe disso. Pra mim… funcionou muito bem»."],
  ["B2","E","b2","","¿Qué critica?",["Que el cambio se decidió de repente, sin consultar a nadie.","Que le quitaron el ordenador.","Que hay pocas reuniones.","Que los compañeros no trabajan desde casa."],"«Decidiu tudo de uma hora pra outra, sem perguntar nada pra ninguém»."],
  ["B2","E","b2","","¿Qué propone?",["Consultar a los equipos antes de cualquier cambio, con un formulario.","Volver al trabajo presencial.","Contratar a una consultoría.","Reducir el número de reuniones a la mitad."],"«Antes de qualquer mudança nova, a gente faz uma consulta rápida… um formulário já resolve»."],
  ["B2","G","","Completa la frase:","Se eu ___ mais cedo, teria pegado o ônibus.",["tivesse saído","tinha saído","saísse","tiver saído"],"Hipótesis sobre el pasado: «se eu tivesse saído… teria pegado»."],
  ["B2","G","","Palabra trampa:","«Ela ficou <em>brava</em> comigo.» ¿Qué pasó?",["Se enojó conmigo.","Fue valiente conmigo.","Se quedó tranquila.","Se fue conmigo."],"En Brasil «brava» es enojada. Valiente es «corajosa»."],
  ["B2","G","","Completa la frase:","É importante ___ cedo amanhã. (nosotros)",["chegarmos","chegamos","chegar-nos","chegássemos"],"Infinitivo personal: «para nós chegarmos». No existe en español."],
  ["B2","G","","Expresión:","«No fim, quem <em>pagou o pato</em> fui eu.»",["cargué con la culpa","invité la cena","perdí el vuelo","me reí mucho"],"«Pagar o pato» = cargar con una culpa que no era tuya."],
  ["B2","G","","Completa la frase:","Embora ___ tarde, decidimos sair.",["fosse","era","foi","seja"],"«Embora» pide subjuntivo: embora fosse tarde."],

  // ---------- C1 ----------
  ["C1","L","c1","","Para el autor citado, ¿qué es el «hombre cordial»?",["Quien actúa por el afecto y mezcla lo público con lo privado.","Quien es amable y educado con todos.","Quien respeta las reglas impersonales.","Quien desconfía de su familia."],"El texto aclara que no es gentileza: es actuar por el corazón y tener dificultad para separar lo público de lo privado."],
  ["C1","L","c1","","¿Qué implica que la cordialidad «também inclui a inimizade»?",["Que actuar por el afecto puede llevar tanto a acoger como a excluir.","Que los brasileños son hostiles.","Que el autor cambió de opinión.","Que la amistad es más importante que la ley."],"«Quem age pelo coração pode tanto acolher quanto excluir»."],
  ["C1","L","c1","","¿Qué hace el último párrafo?",["Presenta posturas a favor y en contra de la vigencia del concepto.","Concluye que el concepto ya no sirve.","Resume la biografía del autor.","Propone una solución para el clientelismo."],"«Há quem veja… há quem considere…»: expone dos posturas sin cerrar el debate."],
  ["C1","E","c1","","¿Cómo salió adelante el proyecto?",["Con muchas dificultades.","Rápido y sin problemas.","Gracias a un aumento de presupuesto.","No llegó a salir."],"«Aos trancos e barrancos» = a duras penas, con muchos tropiezos."],
  ["C1","E","c1","","¿Qué hizo la coordinadora?",["Insistió, renegoció plazos, buscó otro proveedor y cuidó el clima del equipo.","Dio discursos motivacionales a diario.","Contrató a dos personas nuevas.","Pidió más presupuesto a la dirección."],"«Bateu o pé, renegociou o prazo… foi atrás de outro fornecedor… não deixou o clima da equipe desandar». Y aclara que no es de discursos."],
  ["C1","E","c1","","«Segurou a barra» significa…",["aguantó la situación difícil","se agarró a la barra","dejó el trabajo","celebró el resultado"],"«Segurar a barra» = aguantar, sostener una situación complicada."],
  ["C1","G","","Completa la frase:","Caso você ___ alguma dúvida, me avise.",["tenha","tiver","tem","tivesse"],"«Caso» pide presente do subjuntivo: caso você tenha."],
  ["C1","G","","Completa la frase:","Não há quem não ___ dessa música.",["goste","gosta","gostar","gostasse"],"Oración relativa con antecedente negado: subjuntivo, «goste»."],
  ["C1","G","","Palabra trampa:","En portugués, <em>apelido</em> es…",["un apodo","el apellido","una llamada","un aplazamiento"],"«Apelido» es apodo. El apellido es «sobrenome»."],
  ["C1","G","","Registro:","¿Cuál es más adecuada en un correo formal?",["Gostaria de solicitar uma cópia do contrato.","Me manda aí uma cópia do contrato.","Quero que vocês me mandem o contrato.","Tô precisando do contrato, beleza?"],"«Gostaria de solicitar» es cortés y formal; las demás son coloquiales o demasiado directas."],
  ["C1","G","","Completa la frase:","Mal ___ em casa, começou a chover.",["cheguei","chegasse","chegava","chegar"],"«Mal» + pretérito = apenas, en cuanto: mal cheguei."]
];

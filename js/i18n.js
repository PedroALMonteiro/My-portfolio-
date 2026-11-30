(function () {
  "use strict";

  const IDIOMAS = ["pt", "en", "zh"];
  const IDIOMA_PADRAO = "en"; 
  const CODIGO_HTML = { pt: "pt-BR", en: "en", zh: "zh-CN" };
  const CHAVE_STORAGE = "idioma-portfolio";

  const traducoes = {

    pt: {
      "msg.copiado": "E-mail copiado!",
      "msg.erro": "Não consegui copiar. Selecione o e-mail acima e copie manualmente."
    },

    en: {
      "msg.copiado": "Email copied!",
      "msg.erro": "Couldn't copy. Select the email above and copy it manually.",


      "skip": "Skip to content",
      "nav.label": "Main",
      "nav.inicio": "Home",
      "nav.sobre": "About",
      "nav.projetos": "Projects",
      "nav.estudos": "Studies",
      "lang.label": "Language",
      "selo.ok": "Mission accomplished",
      "curso.scrum": "Agile Project Management with Scrum and Kanban",
      "tag.braille": "Braille",
      "tag.audio": "Audio description",
      "tag.grupo": "Teamwork",
      "tag.groq": "Groq (AI)",
      "tag.cripto": "Encryption",
      "tag.narrativa": "Narrative",
      "tag.dupla": "Pair work",


      "idx.title": "Pedro Monteiro | Portfolio",
      "idx.desc": "Portfolio of Pedro Monteiro, a Computer Science student at CESAR School.",
      "idx.eyebrow": "Computer Science · CESAR School",
      "idx.lead": "First-semester student, heading into the second. I like understanding how things work under the hood and using that to solve real problems.",
      "idx.btn.projetos": "View projects",
      "idx.btn.contato": "Contact",
      "idx.foto.alt": "Pedro Monteiro in a black jacket, in front of a river surrounded by tall buildings",
      "idx.int.titulo": "Professional interests",
      "idx.int.back.t": "Back-end and logic",
      "idx.int.back.p": "In Cofre Seguro, what hooked me most was the back end: thinking through the logic underneath the app to solve a real problem, and figuring out how to work with an AI agent in a project that handles sensitive data.",
      "idx.int.seg.t": "Digital security",
      "idx.int.seg.p": "Working with passwords showed me how a common habit, like reusing the same password, can expose several accounts at once.",
      "idx.int.acess.t": "Accessible technology",
      "idx.int.acess.p": "With ReciMap, the idea is to use technology so that people with visual impairments can enjoy the city with more autonomy.",
      "idx.int.cod.t": "Clean code",
      "idx.int.cod.p": "I want to optimize and better organize my code, and build personal projects to experience the difficulties of the process firsthand.",
      "idx.p1.titulo": "Project 1: ReciMap",
      "idx.p1.p": "A tactile map with audio description for tourists with visual impairments, featuring three buildings at Marco Zero, in Recife, including Caixa Cultural. The idea is to tell the history and architecture of each one and give visitors a good experience of the city.",
      "idx.p1.btn": "Read the full description",
      "idx.cont.titulo": "Contact",
      "idx.cont.p": "If you'd like to talk about projects, internships, or studies, just reach out.",
      "idx.cont.copiar": "Copy email",


      "sob.title": "About | Pedro Monteiro",
      "sob.desc": "Who Pedro Monteiro is: the path to Computer Science, what inspires me, and what I like to do outside of code.",
      "sob.h1": "About me",
      "sob.lead": "A bit about who I am, in and out of code.",
      "sob.traj.t": "How I got here",
      "sob.traj.p1": "I'm a Computer Science student at CESAR School. I chose the major because it was the only field I truly identified with: since childhood I've been around technology, whether in games or online services, and I've always enjoyed thinking about how all of it works and how it transforms society.",
      "sob.traj.p2": "In my first semester, I worked on Cofre Seguro and ReciMap. What I enjoyed most was developing the back end of Cofre Seguro, which demands logical reasoning to solve a real problem and is a constant challenge.",
      "sob.traj.p3": "Now I want to optimize and better organize my code and build personal projects to face the difficulties of this process in practice. I'm looking for hands-on projects that help me build a solid foundation, and I'm also open to internships.",
      "sob.insp.t": "What inspires me",
      "sob.insp.l1": "Understanding how technology works and how it changes society.",
      "sob.insp.l2": "Projects that solve real problems, like making a tour more accessible or protecting ordinary people's accounts.",
      "sob.insp.l3": "Team games that mix quick thinking, strategy, and the company of friends.",
      "sob.insp.l4": "Working as a team to successfully reach the established goal by combining the individual skills of everyone involved in the project.",
      "sob.form.t": "Education and courses",
      "sob.form.agora": "Currently studying",
      "sob.form.cursos": "Completed courses",
      "sob.fora.t": "Outside of code",
      "sob.jiu.t": "Jiu-jitsu",
      "sob.jiu.d": "I've been training for a little over a year and I'm still taking my first steps. I like how the sport demands technique, patience, and attention to detail.",
      "sob.fut.t": "Football",
      "sob.fut.d": "I'm a Sport Recife supporter and follow the team closely: I try not to miss a single game.",
      "sob.jogos.t": "Games",
      "sob.jogos.d": "GTA, FIFA, Fortnite, Rainbow Six Siege, and Call of Duty are among the ones I've enjoyed most. My favorites are the ones that demand quick decisions, strategy, and teamwork, and that always end up bringing friends together.",
      "sob.leit.t": "Reading",
      "sob.leit.d": "Away from screens, I'm very interested in books on a wide range of topics.",


      "pro.title": "Projects | Pedro Monteiro",
      "pro.desc": "Projects by Pedro Monteiro: ReciMap, Cofre Seguro, and a no-code narrative game.",
      "pro.h1": "Projects",
      "pro.lead": "Work from my first semester. Two of them are still in development.",
      "pro.rm.selo": "Project 1 · Mission in progress",
      "pro.rm.p1": "A tactile map with audio description, designed for tourists with visual impairments. It features three buildings at Marco Zero, in Recife, including Caixa Cultural, and tells the history and architecture of each so visitors have a good experience of the city.",
      "pro.rm.h3": "How the map works",
      "pro.rm.l1": "Relief inspired by existing three-dimensional maps.",
      "pro.rm.l2": "Braille as support, for those who read it.",
      "pro.rm.l3": "Buttons that the visitor presses to hear audio with the history and description of the buildings.",
      "pro.rm.l4": "Intuitive to use, so visitors can explore without needing instructions.",
      "pro.rm.p2": "As Braille use has been declining with audio technologies, audio description also reaches those who don't read Braille. The prototype uses Arduino.",
      "pro.rm.btn": "View project site",
      "pro.cs.selo": "Interface in development",
      "pro.cs.p1": "A credential manager built by a group in Python (the name means “Secure Vault”). It started in the terminal and is now getting an interface with the Flet library. The focus was young users, who tend to use the same password across several services, which exposes every account if one of them leaks.",
      "pro.cs.h3": "What it does",
      "pro.cs.l1": "User registration and credential storage by category: banking, social media, studies, others, and categories created by the user.",
      "pro.cs.l2": "Password strength requirements. Each category has a defined minimum strength, shown to the user.",
      "pro.cs.l3": "An AI assistant (Groq) that generates strong passwords and answers questions without exposing confidential data. Users can also create their own password.",
      "pro.cs.l4": "Action log, recording what was done, the day, and the time.",
      "pro.cs.l5": "Security summary with the number of weak, common, and repeated passwords.",
      "pro.cs.l6": "To view a service's password, the user confirms their own account password, created at initial registration.",
      "pro.cs.l7": "Reading, updating (service, username, password), and deleting credentials.",
      "pro.cs.p2": "On Cofre Seguro, I worked on the back end, the part I enjoyed developing the most. Besides the project's rules, such as the minimum strength of each category, the analysis of weak, common, and repeated passwords, and the account password confirmation before showing a credential, we implemented the encryption of stored passwords from scratch, without libraries, using bitwise operations. It was an exercise that helped me understand how a cipher works under the hood.",
      "pro.cs.btn": "View code",
      "pro.jg.selo": "Mission accomplished · No-code · In a pair",
      "pro.jg.t": "No-code narrative game",
      "pro.jg.p1": "A short game made by a pair without writing code, with a carefully thought-out story. The protagonist is a cat who has already died but doesn't know it: she believes she is lost and tries to understand where she is.",
      "pro.jg.p2": "Along the way, she meets memorable characters who help her but who also don't understand everything about her, like the fact that she had an owner. They find the idea strange and think humans are dangerous. The game is brief on purpose, but the story was planned from the start.",


      "est.title": "Studies | Pedro Monteiro",
      "est.desc": "Pedro Monteiro's studies in the first semester: languages and technologies, certificates, and talks.",
      "est.h1": "Studies",
      "est.lead": "What I learned and experienced in my first semester: the languages I used, the certificates I earned, and the talks I attended.",
      "est.tec.t": "Languages and technologies",
      "est.tec.py": "Foundation of Cofre Seguro, from the terminal to the interface.",
      "est.tec.js": "Cisco course and the interactions on this portfolio.",
      "est.tec.html": "The structure of every page on this site.",
      "est.tec.css": "Layout with Flexbox and Grid, colors, and typography.",
      "est.tec.md": "Used in READMEs and project documentation.",
      "est.tec.c.t": "C on Arduino",
      "est.tec.c.p": "A first contact with hardware programming.",
      "est.cert.t": "Certificates",
      "est.cert.p1": "Course completed at Cisco, with certificate.",
      "est.cert.p2": "Course completed, with certificate."
    },

    zh: {
      "msg.copiado": "邮箱已复制！",
      "msg.erro": "复制失败。请选中上方的邮箱地址并手动复制。",

  
      "skip": "跳转到正文",
      "nav.label": "主导航",
      "nav.inicio": "首页",
      "nav.sobre": "关于",
      "nav.projetos": "项目",
      "nav.estudos": "学习",
      "lang.label": "语言",
      "selo.ok": "任务完成",
      "curso.scrum": "Scrum 与看板（Kanban）敏捷项目管理",
      "tag.braille": "盲文",
      "tag.audio": "音频描述",
      "tag.grupo": "团队合作",
      "tag.groq": "Groq（AI）",
      "tag.cripto": "加密",
      "tag.narrativa": "叙事",
      "tag.dupla": "双人合作",


      "idx.title": "Pedro Monteiro | 作品集",
      "idx.desc": "Pedro Monteiro 的作品集，CESAR School 计算机科学专业学生。",
      "idx.eyebrow": "计算机科学 · CESAR School",
      "idx.lead": "目前就读第一学期，即将升入第二学期。我喜欢弄清事物的内部运作原理，并用它来解决真实的问题。",
      "idx.btn.projetos": "查看项目",
      "idx.btn.contato": "联系我",
      "idx.foto.alt": "Pedro Monteiro 身穿黑色夹克，站在被高楼环绕的河边",
      "idx.int.titulo": "职业兴趣",
      "idx.int.back.t": "后端与逻辑",
      "idx.int.back.p": "在 Cofre Seguro 项目中，最吸引我的是后端：思考应用背后的逻辑来解决真实问题，以及如何在涉及敏感数据的项目中与 AI 智能体协作。",
      "idx.int.seg.t": "数字安全",
      "idx.int.seg.p": "处理密码的经历让我明白，重复使用同一个密码这样的常见习惯，可能会让多个账户同时暴露在风险之下。",
      "idx.int.acess.t": "无障碍技术",
      "idx.int.acess.p": "在 ReciMap 项目中，我们希望借助技术，让视障人士能够更自主地游览这座城市。",
      "idx.int.cod.t": "整洁的代码",
      "idx.int.cod.p": "我想优化并更好地组织自己的代码，并通过个人项目亲身体验这一过程中的困难。",
      "idx.p1.titulo": "项目 1：ReciMap",
      "idx.p1.p": "一款为视障游客设计的带音频描述的触觉地图，呈现累西腓 Marco Zero 广场的三座建筑，其中包括 Caixa Cultural。我们希望讲述每座建筑的历史与建筑风格，让游客获得良好的城市体验。",
      "idx.p1.btn": "阅读完整介绍",
      "idx.cont.titulo": "联系方式",
      "idx.cont.p": "如果你想聊聊项目、实习或学习，欢迎随时联系我。",
      "idx.cont.copiar": "复制邮箱",


      "sob.title": "关于 | Pedro Monteiro",
      "sob.desc": "Pedro Monteiro 是谁：走上计算机科学道路的经历、我的灵感来源，以及代码之外的兴趣爱好。",
      "sob.h1": "关于我",
      "sob.lead": "关于我的一点介绍，包括代码之内与代码之外。",
      "sob.traj.t": "我的来路",
      "sob.traj.p1": "我是 CESAR School 计算机科学专业的学生。我选择这个专业，是因为它是唯一让我真正有共鸣的领域：从小我就生活在科技环境里，无论是游戏还是在线服务，我一直喜欢思考这一切是如何运作的，以及它如何改变社会。",
      "sob.traj.p2": "第一学期，我参与了 Cofre Seguro 和 ReciMap 两个项目。我最喜欢的是开发 Cofre Seguro 的后端，它需要用逻辑思维解决真实的问题，始终充满挑战。",
      "sob.traj.p3": "现在，我想优化并更好地组织自己的代码，并通过个人项目在实践中面对这一过程中的困难。我在寻找能帮助我打下扎实基础的实践项目，同时也欢迎实习机会。",
      "sob.insp.t": "我的灵感来源",
      "sob.insp.l1": "了解技术如何运作，以及它如何改变社会。",
      "sob.insp.l2": "解决真实问题的项目，例如让出行游览更加无障碍，或保护普通人的账户安全。",
      "sob.insp.l3": "融合快速思考、策略与朋友陪伴的团队游戏。",
      "sob.insp.l4": "以团队方式工作，结合项目中每个人的个人技能，成功达成既定目标。",
      "sob.form.t": "学业与课程",
      "sob.form.agora": "目前在学",
      "sob.form.cursos": "已完成的课程",
      "sob.fora.t": "代码之外",
      "sob.jiu.t": "巴西柔术",
      "sob.jiu.d": "我练习了一年多，仍处于入门阶段。我喜欢这项运动对技巧、耐心和细节的要求。",
      "sob.fut.t": "足球",
      "sob.fut.d": "我是累西腓体育俱乐部（Sport Recife）的球迷，一直密切关注球队，尽量不错过任何一场比赛。",
      "sob.jogos.t": "游戏",
      "sob.jogos.d": "GTA、FIFA、Fortnite、Rainbow Six Siege 和 Call of Duty 是我最喜欢的游戏之一。我最爱的是那些需要快速决策、策略和团队配合，并总能把朋友们聚在一起的游戏。",
      "sob.leit.t": "阅读",
      "sob.leit.d": "离开屏幕后，我对各种主题和内容的书籍都很感兴趣。",


      "pro.title": "项目 | Pedro Monteiro",
      "pro.desc": "Pedro Monteiro 的项目：ReciMap、Cofre Seguro 和一款无代码叙事游戏。",
      "pro.h1": "项目",
      "pro.lead": "我第一学期的作品，其中两个仍在开发中。",
      "pro.rm.selo": "项目 1 · 任务进行中",
      "pro.rm.p1": "一款带音频描述的触觉地图，专为视障游客设计。它呈现累西腓 Marco Zero 广场的三座建筑，其中包括 Caixa Cultural，并讲述每座建筑的历史与建筑风格，让游客获得良好的城市体验。",
      "pro.rm.h3": "地图如何运作",
      "pro.rm.l1": "浮雕设计灵感来自现有的三维地图。",
      "pro.rm.l2": "以盲文作为辅助，供会读盲文的人使用。",
      "pro.rm.l3": "游客按下按钮，即可收听介绍建筑历史与外观的音频。",
      "pro.rm.l4": "操作直观，游客无需说明即可自行探索。",
      "pro.rm.p2": "随着音频技术的发展，盲文的使用正在减少，因此音频描述也能服务不会读盲文的人。原型使用 Arduino。",
      "pro.rm.btn": "查看项目网站",
      "pro.cs.selo": "界面开发中",
      "pro.cs.p1": "一款由小组使用 Python 开发的凭据管理器（项目名称意为“安全保险箱”）。它最初在终端中运行，现在正在使用 Flet 库开发图形界面。我们的目标用户是年轻人，他们常在多个服务中使用同一个密码，一旦其中一个泄露，所有账户都会暴露。",
      "pro.cs.h3": "功能介绍",
      "pro.cs.l1": "用户注册，并按类别存储凭据：银行、社交媒体、学习、其他，以及用户自建类别。",
      "pro.cs.l2": "密码强度要求。每个类别都设有最低强度，并向用户显示。",
      "pro.cs.l3": "一个 AI 助手（Groq），可生成强密码并解答问题，同时不泄露任何机密数据。用户也可以自己设置密码。",
      "pro.cs.l4": "操作日志，记录所执行的操作及其日期和时间。",
      "pro.cs.l5": "安全摘要，显示弱密码、常见密码和重复密码的数量。",
      "pro.cs.l6": "要查看某项服务的密码，用户需先确认自己账户的密码（注册时创建）。",
      "pro.cs.l7": "查看、更新（服务、用户名、密码）和删除凭据。",
      "pro.cs.p2": "在 Cofre Seguro 项目中，我负责后端，这也是我最喜欢开发的部分。除了项目本身的规则，例如各类别的最低密码强度、对弱密码、常见密码和重复密码的分析，以及在显示凭据前确认账户密码之外，我们还不借助任何库、使用位运算从零实现了对已存储密码的加密。这次练习让我理解了加密算法的内部工作原理。",
      "pro.cs.btn": "查看代码",
      "pro.jg.selo": "任务完成 · 无代码 · 双人合作",
      "pro.jg.t": "无代码叙事游戏",
      "pro.jg.p1": "一款由两人合作、无需编写代码的短篇游戏，故事经过精心构思。主角是一只已经死去却不自知的猫：她以为自己迷路了，努力想弄清自己身在何处。",
      "pro.jg.p2": "一路上，她遇到了几个令人印象深刻的角色，他们帮助她，却也无法理解她的全部，比如她曾有一位主人。他们觉得这个想法很奇怪，并认为人类很危险。游戏有意保持简短，但故事从一开始就经过了规划。",


      "est.title": "学习 | Pedro Monteiro",
      "est.desc": "Pedro Monteiro 第一学期的学习：编程语言与技术、证书和讲座。",
      "est.h1": "学习",
      "est.lead": "我第一学期的所学所历：使用过的编程语言、获得的证书以及参加过的讲座。",
      "est.tec.t": "语言与技术",
      "est.tec.py": "Cofre Seguro 的基础，从终端到界面。",
      "est.tec.js": "思科课程，以及本作品集中的交互功能。",
      "est.tec.html": "本网站所有页面的结构。",
      "est.tec.css": "使用 Flexbox 和 Grid 布局，以及配色与排版。",
      "est.tec.md": "用于 README 和项目文档。",
      "est.tec.c.t": "Arduino 上的 C 语言",
      "est.tec.c.p": "硬件编程的初次接触。",
      "est.cert.t": "证书",
      "est.cert.p1": "已在思科完成课程并获得证书。",
      "est.cert.p2": "已完成课程并获得证书。"
    }
  };

  let idiomaAtual = "pt";

 
  window.traduzir = function (chave) {
    const atual = traducoes[idiomaAtual] || {};
    if (chave in atual) return atual[chave];
    return traducoes.pt[chave] || "";
  };

  function lerEscolhaSalva() {
    try {
      const salvo = localStorage.getItem(CHAVE_STORAGE);
      return IDIOMAS.includes(salvo) ? salvo : null;
    } catch (erro) {
      return null; 
    }
  }

  function guardarEscolha(idioma) {
    try {
      localStorage.setItem(CHAVE_STORAGE, idioma);
    } catch (erro) {
  
    }
  }

  function idiomaDoNavegador() {
    const lista = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language];

    for (const codigo of lista) {
  
      const base = String(codigo || "").toLowerCase().split("-")[0];
      if (IDIOMAS.includes(base)) return base;
    }
    return IDIOMA_PADRAO;
  }


  const alvos = [];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    alvos.push({ el, chave: el.getAttribute("data-i18n"), atributo: null, original: el.textContent });
  });

  ["alt", "content", "aria-label"].forEach((atributo) => {
    document.querySelectorAll(`[data-i18n-${atributo}]`).forEach((el) => {
      alvos.push({
        el,
        chave: el.getAttribute(`data-i18n-${atributo}`),
        atributo,
        original: el.getAttribute(atributo)
      });
    });
  });

  const botoes = document.querySelectorAll(".idioma");

  function aplicar(idioma) {
    const dicionario = traducoes[idioma] || {};

    alvos.forEach(({ el, chave, atributo, original }) => {
      const valor = idioma === "pt" ? original : (dicionario[chave] ?? original);
      if (atributo) {
        el.setAttribute(atributo, valor);
      } else {
        el.textContent = valor;
      }
    });

    document.documentElement.lang = CODIGO_HTML[idioma];
    botoes.forEach((botao) => {
      botao.setAttribute("aria-pressed", String(botao.dataset.idioma === idioma));
    });
    idiomaAtual = idioma;
  }

  const grupo = document.querySelector(".idiomas");
  if (grupo) grupo.hidden = false; 

  botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
      const escolhido = botao.dataset.idioma;
      aplicar(escolhido);
      guardarEscolha(escolhido);
    });
  });

  aplicar(lerEscolhaSalva() || idiomaDoNavegador());
})();

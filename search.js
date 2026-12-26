/* 站内搜索：关键词 → 对应页面，回车或按钮直达 */
(function () {
  var routes = [
    { page: 'lottery.html',      keys: ['彩票', 'caipiao', 'cp'] },
    { page: 'travel.html',        keys: ['旅游', '旅行', 'lvyou'] },
    { page: 'games.html',        keys: ['游戏', 'youxi', 'yx', '王者', '王者荣耀'] },
    { page: 'sports.html',        keys: ['运动', 'yundong', 'yd'] },
    { page: 'education.html',    keys: ['学历', 'xueli', 'xl', '幼儿园'] },
    { page: 'edu-primary.html',  keys: ['小学', 'xiaoxue', '载德', '副班长', '课代表'] },
    { page: 'edu-junli.html',    keys: ['初中', 'chuzhong', '君里', '物理'] },
    { page: 'edu-zhongji.html',  keys: ['高中', 'gaozhong', '纪念中学', '纪中', '化学'] },
    { page: 'university.html',   keys: ['大学', 'daxue', '深技大', '深圳技术大学'] },
    { page: 'edu-union.html',    keys: ['学生会', 'xueshenghui', 'xsh', '宣传部'] },
    { page: 'edu-lab.html',     keys: ['实验室', 'shiyan', '实验室篇', '208'] },
    { page: 'edu-volunteer.html',keys: ['志愿服务', 'zhiyuan', '三下乡', '潮州'] },
    { page: 'edu-honors.html',   keys: ['荣誉', 'rongyu', 'ry', '证书', '获奖'] },
    { page: 'society.html',     keys: ['社会经历', 'shehui', '驾照', '四级', '英语四级'] },
    { page: 'contact.html',      keys: ['联系方式', 'lianxi', '微信', '二维码'] }
  ];

  function norm(s) {
    return (s || '').trim().toLowerCase().replace(/\s+/g, '');
  }

  function find(q) {
    if (!q) return null;
    for (var i = 0; i < routes.length; i++) {
      var r = routes[i];
      for (var j = 0; j < r.keys.length; j++) {
        if (r.keys[j].toLowerCase() === q || r.keys[j].toLowerCase().indexOf(q) !== -1) {
          return r.page;
        }
      }
    }
    return null;
  }

  function go(q) {
    var page = find(norm(q));
    if (page) {
      location.href = page;
    } else if (norm(q)) {
      alert('没有找到「' + q + '」，试试：彩票、旅游、游戏、运动、小学、初中、高中、大学、学生会、实验室、志愿服务、荣誉、社会经历、联系方式');
    }
  }

  window.SiteSearch = { go: go, find: find };
})();

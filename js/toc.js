$(document).ready(function() {
    var tocHeading = [];
    // 动态检查标题，有就纳入目录树，除h1标签外断层就忽略后面所有标题
    for (var i = 1; i <= 6; i++) {
      if ($("h" + i).length > 0) {
        tocHeading.push("h" + i);
      } else if (i > 1) {
        break;
      }
    }
    // 标题数量为零隐藏目录
    if (!tocHeading.length) {
      $("#toc").hide();
    } else {
      tocbot.init({
        tocSelector: '#toc',          // 目录容器
        contentSelector: '.post-main', // 内容区域
        headingSelector: tocHeading.join(","),   // 抓取哪些标题
        tocScrollOffset: 100,
        bottomModeThreshold: -100,
      });

    }

});
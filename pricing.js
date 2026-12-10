// 단가 계산 (미디어킷·관리자 공용)
function rateCard(s, p){
  const reel = Math.max(p.minimum, s.avgReelViews/1000*p.reelPerThousandViews);
  const shorts = s.ytSubscribers? (s.avgReelViews*0.5)/1000*p.shortsPerThousandViews : 0;
  const card = Math.max(p.minimum*0.7, s.igFollowers/1000*p.feedPerThousandFollowers, (s.avgCardViews||0)/1000*p.reelPerThousandViews*0.7);
  const story = Math.max(50000, card*p.storyRatio);
  const pkg = (reel+shorts)*(1+p.adRights30d);
  return {reel, shorts, card, story, pkg,
    cpm: v=> s.avgReelViews? v/(s.avgReelViews/1000):0,
    cpe: v=> s.avgReelEngagement? v/s.avgReelEngagement:0};
}

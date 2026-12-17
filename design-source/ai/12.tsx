const assetPathPrefix = "https://www.figma.com/api/mcp/asset/6abbccb7-9a2d-4677-9360-d90818471599";
const imgProperty1 = `${assetPathPrefix}/57222.svg`;
const imgBorderStroke = `${assetPathPrefix}/5f32e.svg`;
const imgCap = `${assetPathPrefix}/7de07.svg`;
const imgCapacity = `${assetPathPrefix}/7ca4e.svg`;
const imgWifi = `${assetPathPrefix}/e5cf7.svg`;
const imgCellularConnection = `${assetPathPrefix}/ed7f6.svg`;
const imgTime = `${assetPathPrefix}/d4080.svg`;
const imgProperty2 = `${assetPathPrefix}/fc5ef.svg`;
const imgProperty1Ai = `${assetPathPrefix}/dacbb.svg`;
const imgProperty1Ai1 = `${assetPathPrefix}/619b7.svg`;
const imgIcon16Px = `${assetPathPrefix}/b805e.svg`;
const imgIcon24Px = `${assetPathPrefix}/2dde9.svg`;
const imgProperty3 = `${assetPathPrefix}/e631c.svg`;
const imgGroup2053140483 = `${assetPathPrefix}/c1ff9.svg`;
const imgGroup2053140602 = `${assetPathPrefix}/af2f9.svg`;
const imgAi = `${assetPathPrefix}/6200f.svg`;
const imgImage6346677 = `${assetPathPrefix}/437cf.png`;
const imgIcon16Px1 = `${assetPathPrefix}/ba607.svg`;
const imgVector48 = `${assetPathPrefix}/e13f5.svg`;
const imgVector45 = `${assetPathPrefix}/498c5.svg`;
const imgIcon24Px1 = `${assetPathPrefix}/a5593.svg`;
const imgGroup2053140584 = `${assetPathPrefix}/ccf9a.svg`;
const img = `${assetPathPrefix}/e9465.svg`;
const imgIcon28 = `${assetPathPrefix}/ade97.svg`;

type Icon28Props = {
  className?: string;
  property1?: "语音";
};

function Icon28({ className, property1 = "语音" }: Icon28Props) {
  return (
    <div className={className || "relative size-[28px]"} data-node-id="1:3118">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProperty1} />
    </div>
  );
}

type ComponentProps = {
  className?: string;
  property1?: "无btn";
  propValue?: "light";
  satus?: "defalt";
};

function Component({ className, property1 = "无btn", propValue = "light", satus = "defalt" }: ComponentProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-start relative w-[375px]"} data-node-id="1:90">
      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="1:91">
        <div className="h-[34px] relative shrink-0 w-full" data-node-id="1:92" data-name="iPhone X/Home Indicator/Home Indicator - On Light">
          <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I1:92;1:726" />
        </div>
      </div>
    </div>
  );
}

type Component1Props = {
  className?: string;
  propValue?: "light";
  propValue1?: "无icon";
  propValue2?: "无标题";
  propValue3?: "无icon";
};

function Component1({ className, propValue = "light", propValue1 = "无icon", propValue2 = "无标题", propValue3 = "无icon" }: Component1Props) {
  return (
    <div className={className || "content-stretch flex flex-col items-start relative w-[375px]"} data-node-id="1:590">
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1:591">
        <div className="h-[44px] relative shrink-0 w-full" data-node-id="1:592" data-name="➤Status Bar">
          <div className="absolute contents right-[24px] top-[17px]" data-node-id="1:593" data-name="Battery">
            <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="1:594" data-name="Border (Stroke)">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
            </div>
            <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="1:595" data-name="Cap">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
            </div>
            <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="1:596" data-name="Capacity">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
            </div>
          </div>
          <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="1:597" data-name="Wifi">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
          </div>
          <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="1:598" data-name="Cellular Connection">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
          </div>
          <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="1:599" data-name="Time Style">
            <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="1:600" data-name="Time">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type Icon24PxProps = {
  className?: string;
  property1?: "关闭" | "ai-历史对话及管理侧边栏" | "ai-新建对话";
};

function Icon24Px({ className, property1 = "ai-历史对话及管理侧边栏" }: Icon24PxProps) {
  const isAi = property1 === "ai-历史对话及管理侧边栏";
  const isAi1 = property1 === "ai-新建对话";
  return (
    <div className={className || "relative size-[24px]"} id={isAi1 ? "node-1_220" : isAi ? "node-1_215" : "node-1_212"}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={isAi1 ? imgProperty1Ai1 : isAi ? imgProperty1Ai : imgProperty2} />
    </div>
  );
}

type AiProps = {
  className?: string;
  property1?: "默认";
  propValue?: "light";
};

function Ai({ className, property1 = "默认", propValue = "light" }: AiProps) {
  return (
    <div className={className || "h-[119px] overflow-clip relative w-[375px]"} data-node-id="1:3414">
      <div className="absolute content-stretch flex gap-[20px] items-center left-[179px] top-[65px]" data-node-id="1:3415">
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="1:3416">
          <div className="h-[46px] relative shrink-0 w-[62px]" data-node-id="1:3417" data-name="btn">
            <div className="absolute bg-[rgba(255,255,255,0.6)] inset-0 rounded-[24px]" data-node-id="1:3418" data-name="background" />
            <Icon24Px className="absolute left-[19px] size-[24px] top-[11px]" />
          </div>
          <div className="h-[46px] relative shrink-0 w-[62px]" data-node-id="1:3420" data-name="btn">
            <div className="absolute bg-[rgba(255,255,255,0.6)] inset-0 rounded-[24px]" data-node-id="1:3421" data-name="background" />
            <Icon24Px className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" property1="ai-新建对话" />
          </div>
        </div>
        <Icon24Px className="relative shrink-0 size-[24px]" property1="关闭" />
      </div>
      <Component1 className="-translate-x-1/2 absolute content-stretch flex flex-col items-start left-1/2 top-0 w-[375px]" />
    </div>
  );
}

function Icon16Px({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[16px]"} data-node-id="1:1717" data-name="icon_16px/四角星">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16Px} />
    </div>
  );
}

type Ai1Props = {
  className?: string;
  property1?: "light";
};

function Ai1({ className, property1 = "light" }: Ai1Props) {
  return (
    <div className={className || "bg-white border border-solid border-white content-stretch flex flex-col items-start pl-[12px] pr-[8px] py-[8px] relative rounded-[100px]"} data-node-id="117:35129">
      <div className="backdrop-blur-[10px] content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="117:35130" data-name="AI_list">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="117:35131" data-name="content">
          <Icon16Px className="relative shrink-0 size-[16px]" />
          <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] max-w-[261px] not-italic relative shrink-0 text-[#666] text-[14px] whitespace-nowrap" data-node-id="117:35133">
            想添加一台设备
          </p>
        </div>
        <div className="relative shrink-0 size-[20px]" data-node-id="117:35134" data-name="icon_24px/箭头">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
        </div>
      </div>
    </div>
  );
}

type Icon20PxProps = {
  className?: string;
  property1?: "赞" | "踩";
};

function Icon20Px({ className, property1 = "赞" }: Icon20PxProps) {
  const is = property1 === "踩";
  return (
    <div className={className || `relative size-[20px] ${is ? "overflow-clip" : ""}`} id={is ? "node-117_35120" : "node-117_35114"}>
      {property1 === "赞" && <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProperty3} />}
      {is && (
        <div className="absolute flex inset-[15%_13.73%_10%_13.46%] items-center justify-center" data-node-id="117:35121" style={{ containerType: "size" }}>
          <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
            <div className="relative size-full">
              <div className="absolute inset-[-3.34%_-5.15%_-5%_-5.15%]">
                <img alt="" className="block max-w-none size-full" src={imgGroup2053140483} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Icon16Px1({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[16px]"} data-node-id="52:16824" data-name="icon_16px/切换">
      <div className="absolute h-[11px] left-[1.8px] top-[2.5px] w-[12.4px]" data-node-id="52:16838">
        <div className="absolute inset-[-3.98%_0]">
          <img alt="" className="block max-w-none size-full" src={imgGroup2053140602} />
        </div>
      </div>
    </div>
  );
}

function Ai2({ className }: { className?: string }) {
  return (
    <div className={className || "h-[812px] relative w-[375px]"} data-node-id="1:3110" data-name="AI背景">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAi} />
    </div>
  );
}

export default function Component12() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="131:40563" data-name="12">
      <Ai2 className="-translate-x-1/2 absolute h-[812px] left-1/2 top-0 w-[375px]" />
      <div className="absolute contents left-[16px] top-[131px]" data-node-id="169:62796">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['PingFang_SC:Regular'] leading-[1.5] left-[187.5px] not-italic text-[#999] text-[12px] text-center top-[131px] w-[343px]" data-node-id="131:40565">
          9:41
        </p>
        <div className="absolute bg-[rgba(255,255,255,0.9)] content-stretch flex items-start left-[167px] p-[16px] rounded-bl-[24px] rounded-br-[24px] rounded-tl-[24px] rounded-tr-[4px] top-[169px]" data-node-id="131:40566">
          <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#506083] text-[16px] whitespace-nowrap" data-node-id="131:40567">
            睡觉出汗多是缺钙吗？
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col gap-[16px] h-[778px] items-start left-[16px] top-[241px] w-[343px]" data-node-id="131:40568">
          <div className="border border-solid border-white content-stretch flex flex-col gap-[20px] items-center p-[16px] relative rounded-bl-[24px] rounded-br-[24px] rounded-tl-[4px] rounded-tr-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] shrink-0 w-full" data-node-id="131:40569" style={{ backgroundImage: "linear-gradient(97.87246121286596deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
            <div className="content-stretch flex flex-col gap-[28px] items-start relative shrink-0" data-node-id="131:40570">
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="131:40571">
                <div className="relative shrink-0 size-[16px]" data-node-id="131:40572" data-name="icon_16px/进度大">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16Px1} />
                </div>
                <div className="content-stretch flex items-center justify-center pb-px relative shrink-0" data-node-id="131:40573">
                  <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="131:40574">
                    已完成思考
                  </p>
                </div>
                <div className="relative shrink-0 size-[16px]" data-node-id="131:40575" data-name="icon_16px/arrow&复制icon">
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[5px] items-center justify-center left-[calc(50%+0.29px)] top-1/2 w-[11px]" data-node-id="I131:40575;625:27636">
                    <div className="-rotate-90 -scale-y-100 flex-none">
                      <div className="h-[11px] relative w-[5px]">
                        <div className="absolute inset-[-3.67%_-8.88%_-3.67%_-4.97%]">
                          <img alt="" className="block max-w-none size-full" src={imgVector48} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="131:40576">
                <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="131:40577">
                  <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="131:40578">
                    <p className="leading-[1.5]">结合</p>
                  </div>
                  <div className="bg-white content-stretch flex gap-[8px] items-center pl-[4px] pr-[8px] py-[4px] relative rounded-[18px] shrink-0" data-node-id="131:40579">
                    <div className="border border-solid border-white relative rounded-[122.5px] shrink-0 size-[18px]" data-node-id="131:40580" data-name="image 6346677">
                      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[122.5px]">
                        <img alt="" className="absolute h-[107.66%] left-[-6.54%] max-w-none top-[-4.84%] w-[113.9%]" src={imgImage6346677} />
                      </div>
                    </div>
                    <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="131:40581">
                      <p className="leading-[1.5]">小壳宝宝宝</p>
                    </div>
                    <Icon16Px1 className="relative shrink-0 size-[16px]" />
                  </div>
                  <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="131:40583">
                    <p className="leading-[1.5]">个性化数据思考</p>
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['PingFang_SC:Regular'] gap-[12px] items-start not-italic relative shrink-0 text-[16px]" data-node-id="131:40584">
                  <p className="leading-[1.5] relative shrink-0 text-[#111] text-justify w-[311px]" data-node-id="131:40585">
                    1 岁宝宝睡觉出汗多，大多不是缺钙，最常见是捂热和生理特点导致。
                  </p>
                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="131:40586">
                    <p className="leading-[1.5] relative shrink-0 text-[#111] whitespace-nowrap" data-node-id="131:40587">
                      正常生理性出汗（占绝大多数）
                    </p>
                    <div className="leading-[0] relative shrink-0 text-[#666] text-justify w-[311px]" data-node-id="131:40588">
                      <p className="leading-[1.5] mb-0">1 岁宝宝代谢旺盛、体温调节能力还弱，入睡后的前 1～2 小时出汗最明显（上半夜），后半夜慢慢不出汗，宝宝睡得安稳、精神好。</p>
                      <ul className="list-disc">
                        <li className="mb-0 ms-[24px]">
                          <span className="leading-[1.5]">诱因：睡袋太厚、被子多、房间闷、睡前疯玩、睡前喝奶</span>
                        </li>
                        <li className="ms-[24px]">
                          <span className="leading-[1.5]">判断冷热：摸后颈后背，温热干爽正好；潮湿发烫就是穿盖多了。手脚凉是正常现象，别用手脚判断冷热。</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="131:40589">
              <div className="h-0 relative shrink-0 w-[311.003px]" data-node-id="131:40590">
                <div className="absolute inset-[-0.25px_0]">
                  <img alt="" className="block max-w-none size-full" src={imgVector45} />
                </div>
              </div>
              <div className="content-stretch flex gap-[20px] items-center justify-end relative shrink-0 w-full" data-node-id="131:40591">
                <Icon20Px className="relative shrink-0 size-[20px]" />
                <Icon20Px className="overflow-clip relative shrink-0 size-[20px]" property1="踩" />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[272px]" data-node-id="131:40594">
            <Ai1 className="bg-white border border-solid border-white content-stretch flex flex-col items-start pl-[12px] pr-[8px] py-[8px] relative rounded-[100px] shrink-0" />
            <div className="bg-white border border-solid border-white content-stretch flex flex-col items-start pl-[12px] pr-[8px] py-[8px] relative rounded-[100px] shrink-0" data-node-id="131:40596" data-name="AI 关联追问">
              <div className="backdrop-blur-[10px] content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="I131:40596;4450:172762" data-name="AI_list">
                <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I131:40596;4450:172763" data-name="content">
                  <Icon16Px className="relative shrink-0 size-[16px]" />
                  <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] max-w-[261px] not-italic relative shrink-0 text-[#666] text-[14px] whitespace-nowrap" data-node-id="I131:40596;4450:172765">
                    创建宝宝档案
                  </p>
                </div>
                <div className="relative shrink-0 size-[20px]" data-node-id="I131:40596;4450:172766" data-name="icon_24px/箭头">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px1} />
                </div>
              </div>
            </div>
            <div className="bg-white border border-solid border-white content-stretch flex flex-col items-start pl-[12px] pr-[8px] py-[8px] relative rounded-[100px] shrink-0" data-node-id="131:40597" data-name="AI 关联追问">
              <div className="backdrop-blur-[10px] content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="I131:40597;4450:172762" data-name="AI_list">
                <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I131:40597;4450:172763" data-name="content">
                  <Icon16Px className="relative shrink-0 size-[16px]" />
                  <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] max-w-[261px] not-italic relative shrink-0 text-[#666] text-[14px] whitespace-nowrap" data-node-id="I131:40597;4450:172765">
                    想体验更多产品
                  </p>
                </div>
                <div className="relative shrink-0 size-[20px]" data-node-id="I131:40597;4450:172766" data-name="icon_24px/箭头">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px1} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Ai className="-translate-x-1/2 absolute h-[119px] left-1/2 overflow-clip top-0 w-[375px]" />
      <div className="-translate-x-1/2 absolute bottom-0 h-[128px] left-1/2 overflow-clip w-[375px]" data-node-id="131:40600" data-name="ai-语音">
        <div className="absolute h-[128px] left-[0.48px] top-[-0.22px] w-[375px]" data-node-id="I131:40600;5352:68796">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053140584} />
        </div>
        <div className="-translate-x-1/2 absolute bottom-0 h-[128px] left-1/2 w-[375px]" data-node-id="I131:40600;5474:62761" data-name="底部光影">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </div>
        <Component className="-translate-x-1/2 absolute bottom-0 content-stretch flex flex-col items-start left-1/2 w-[375px]" />
        <div className="absolute h-[60px] left-[20px] top-[24px] w-[335px]" data-node-id="I131:40600;6247:38006" data-name="Input">
          <div className="absolute contents inset-[0_0_0_82.09%]" data-node-id="I131:40600;6247:38006;6247:34008">
            <div className="absolute flex inset-[0_0_0_82.09%] items-center justify-center" data-node-id="I131:40600;6247:38006;6247:34009" style={{ containerType: "size" }}>
              <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                <div className="bg-white relative rounded-[48px] shadow-[0px_20px_30px_0px_rgba(0,0,0,0.03)] size-full" data-name="底色" />
              </div>
            </div>
            <div className="absolute flex inset-[0_0_0_82.09%] items-center justify-center" data-node-id="I131:40600;6247:38006;6247:34010" style={{ containerType: "size" }}>
              <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                <div className="border-[#a6ccfe] border-[1.6px] border-solid relative rounded-[32px] size-full" data-name="描边" />
              </div>
            </div>
            <Icon28 className="absolute inset-[26.67%_4.78%_26.67%_86.87%]" />
          </div>
          <div className="absolute bg-white inset-[0_22.69%_0_0] rounded-[32px] shadow-[0px_20px_30px_0px_rgba(0,0,0,0.03)]" data-node-id="I131:40600;6247:38006;6247:34012" data-name="底色" />
          <div className="absolute border-[#a6ccfe] border-[1.6px] border-solid inset-[0_22.69%_0_0] rounded-[32px]" data-node-id="I131:40600;6247:38006;6247:34013" data-name="描边" />
          <div className="absolute content-stretch flex gap-[12px] inset-[20%_29.55%_20%_3.58%] items-center" data-node-id="I131:40600;6247:38006;6247:34014">
            <div className="flex items-center justify-center relative shrink-0" data-node-id="I131:40600;6247:38006;6247:34015">
              <div className="-scale-y-100 flex-none rotate-180">
                <a className="block cursor-pointer overflow-clip relative rounded-[49.5px] size-[36px]" data-name="icon_36px添加">
                  <div className="absolute flex items-center justify-center left-0 size-[36px] top-0" data-node-id="I131:40600;6247:38006;6247:34016">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <div className="bg-black relative rounded-[18px] size-[36px]" />
                    </div>
                  </div>
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[28px] top-1/2" data-node-id="I131:40600;6247:38006;6247:34017">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <div className="relative size-[28px]" data-name="icon_28">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon28} />
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[16px] whitespace-nowrap" data-node-id="I131:40600;6247:38006;6247:34018">
              <p className="leading-[1.5]">想聊什么都可以和我说～</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

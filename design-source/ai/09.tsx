const assetPathPrefix = "https://www.figma.com/api/mcp/asset/b3e2bb6a-c103-4cf2-9672-91156b0ec17b";
const imgIcon16Px = `${assetPathPrefix}/b805e.svg`;
const imgIcon = `${assetPathPrefix}/70206.svg`;
const imgGroup2053140602 = `${assetPathPrefix}/af2f9.svg`;
const imgBorderStroke = `${assetPathPrefix}/5f32e.svg`;
const imgCap = `${assetPathPrefix}/7de07.svg`;
const imgCapacity = `${assetPathPrefix}/7ca4e.svg`;
const imgWifi = `${assetPathPrefix}/e5cf7.svg`;
const imgCellularConnection = `${assetPathPrefix}/ed7f6.svg`;
const imgTime = `${assetPathPrefix}/d4080.svg`;
const imgProperty1 = `${assetPathPrefix}/fc5ef.svg`;
const imgProperty1Ai = `${assetPathPrefix}/dacbb.svg`;
const imgProperty1Ai1 = `${assetPathPrefix}/619b7.svg`;
const imgAi = `${assetPathPrefix}/6200f.svg`;
const img = `${assetPathPrefix}/ff390.png`;
const imgImage6346677 = `${assetPathPrefix}/437cf.png`;
const imgImage6346678 = `${assetPathPrefix}/a4e87.png`;
const imgEllipse2852 = `${assetPathPrefix}/cd0af.png`;
const imgEllipse2853 = `${assetPathPrefix}/8bad9.png`;
const imgEllipse2854 = `${assetPathPrefix}/f28b5.png`;
const imgGroup2053140584 = `${assetPathPrefix}/1fbc3.svg`;
const img1 = `${assetPathPrefix}/048a4.svg`;
const imgVector48 = `${assetPathPrefix}/53053.svg`;
const imgIcon16PxSelect = `${assetPathPrefix}/80516.svg`;
const imgVector84 = `${assetPathPrefix}/6f543.svg`;
const imgIcon16PxSelect1 = `${assetPathPrefix}/9e11a.svg`;
const imgSubtract = `${assetPathPrefix}/f4929.svg`;
const imgVector85 = `${assetPathPrefix}/b6474.svg`;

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

function Icon16Px({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[16px]"} data-node-id="1:1717" data-name="icon_16px/四角星">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16Px} />
    </div>
  );
}

type Icon24PxAiProps = {
  className?: string;
  property1?: "发送";
};

function Icon24PxAi({ className, property1 = "发送" }: Icon24PxAiProps) {
  return (
    <div className={className || "bg-[#111] relative rounded-[66.667px] size-[24px]"} data-node-id="1:3148">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[16px] top-1/2" data-node-id="1:3149">
        <div className="-scale-y-100 flex-none">
          <div className="relative size-[16px]" data-name="功能icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
          </div>
        </div>
      </div>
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
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={isAi1 ? imgProperty1Ai1 : isAi ? imgProperty1Ai : imgProperty1} />
    </div>
  );
}

function Ai({ className }: { className?: string }) {
  return (
    <div className={className || "h-[812px] relative w-[375px]"} data-node-id="1:3110" data-name="AI背景">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAi} />
    </div>
  );
}

type Ai1Props = {
  className?: string;
  property1?: "上滑";
  propValue?: "light";
};

function Ai1({ className, property1 = "上滑", propValue = "light" }: Ai1Props) {
  return (
    <div className={className || "h-[119px] overflow-clip relative w-[375px]"} data-node-id="1:3425">
      <Ai className="-translate-x-1/2 absolute h-[812px] left-1/2 top-0 w-[375px]" />
      <div className="absolute content-stretch flex gap-[20px] items-center left-[179px] top-[65px]" data-node-id="1:3442">
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="1:3443">
          <div className="h-[46px] relative shrink-0 w-[62px]" data-node-id="1:3444" data-name="btn">
            <div className="absolute bg-[rgba(255,255,255,0.6)] inset-0 rounded-[24px]" data-node-id="1:3445" data-name="background" />
            <Icon24Px className="absolute left-[19px] size-[24px] top-[11px]" />
          </div>
          <div className="h-[46px] relative shrink-0 w-[62px]" data-node-id="1:3447" data-name="btn">
            <div className="absolute bg-[rgba(255,255,255,0.6)] inset-0 rounded-[24px]" data-node-id="1:3448" data-name="background" />
            <Icon24Px className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" property1="ai-新建对话" />
          </div>
        </div>
        <Icon24Px className="relative shrink-0 size-[24px]" property1="关闭" />
      </div>
      <Component1 className="-translate-x-1/2 absolute content-stretch flex flex-col items-start left-1/2 top-0 w-[375px]" />
    </div>
  );
}

export default function Component09() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="152:61117" data-name="09">
      <Ai className="-translate-x-1/2 absolute h-[812px] left-1/2 top-0 w-[375px]" />
      <Ai1 className="-translate-x-1/2 absolute h-[119px] left-1/2 overflow-clip top-0 w-[375px]" />
      <div className="absolute bottom-0 h-[336px] left-0 w-[375px]" data-node-id="152:61119" data-name="键盘">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[242.65%] left-0 max-w-none top-[-142.6%] w-full" src={img} />
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bottom-[336px] h-[150px] left-1/2 overflow-clip w-[375px]" data-node-id="152:61120" data-name="ai-语音-文字输入唤起键盘/多宝宝/输入后">
        <div className="absolute h-[150px] left-0 top-0 w-[375px]" data-node-id="152:61121">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053140584} />
        </div>
        <div className="-translate-x-1/2 absolute bottom-0 h-[150px] left-1/2 w-[375px]" data-node-id="152:61128" data-name="底部光影">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
        </div>
        <div className="absolute bg-[rgba(255,255,255,0.6)] content-stretch flex gap-[12px] items-center left-[20px] px-[12px] py-[10px] rounded-[26px] top-[20px]" data-node-id="152:61131">
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="152:61132">
            <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="152:61133">
              <p className="leading-[1.5]">为</p>
            </div>
            <div className="content-stretch flex gap-[8px] items-center relative rounded-[18px] shrink-0" data-node-id="152:61134">
              <div className="border border-solid border-white relative rounded-[122.5px] shrink-0 size-[18px]" data-node-id="152:61135" data-name="image 6346677">
                <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[122.5px]">
                  <div className="absolute inset-0 overflow-hidden rounded-[122.5px]">
                    <img alt="" className="absolute h-[107.66%] left-[-6.54%] max-w-none top-[-4.84%] w-[113.9%]" src={imgImage6346677} />
                  </div>
                  <div className="absolute inset-0 overflow-hidden rounded-[122.5px]">
                    <img alt="" className="absolute left-[-20.64%] max-w-none size-[140.55%] top-[-7.85%]" src={imgImage6346678} />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="152:61136">
                <p className="leading-[1.5]">兜兜宝宝</p>
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="152:61137">
              <p className="leading-[1.5]">咨询</p>
            </div>
          </div>
          <Icon16Px1 className="relative shrink-0 size-[16px]" />
        </div>
        <div className="absolute h-[60px] left-[20px] top-[70px] w-[335px]" data-node-id="152:61139" data-name="Input">
          <div className="absolute bg-white inset-0 rounded-[32px] shadow-[0px_20px_30px_0px_rgba(0,0,0,0.03)]" data-node-id="152:61140" data-name="底色" />
          <div className="absolute border-[#a6ccfe] border-[1.6px] border-solid inset-0 rounded-[32px]" data-node-id="152:61141" data-name="描边" />
          <div className="absolute bottom-[30%] content-stretch flex items-center left-[18px] top-[30%]" data-node-id="152:61142">
            <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] max-w-[259px] not-italic relative shrink-0 text-[#a2a2a2] text-[16px] whitespace-nowrap" data-node-id="152:61143">
              <p className="leading-[1.5]">想聊什么都可以和我说～</p>
            </div>
            <div className="bg-[#111] h-[21px] relative shrink-0 w-px" data-node-id="152:61144" />
          </div>
          <Icon24PxAi className="absolute aspect-[24/24] bg-[#111] left-[87.46%] right-[5.37%] rounded-[66.667px] top-[18px]" />
        </div>
      </div>
      <div className="absolute border border-solid border-white content-stretch flex gap-[10px] items-center left-[20px] pl-[16px] pr-[20px] py-[12px] rounded-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] top-[206px]" data-node-id="152:61146" style={{ backgroundImage: "linear-gradient(133.11041651943032deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
        <Icon16Px className="relative shrink-0 size-[16px]" />
        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[14px] text-center whitespace-nowrap" data-node-id="152:61148">
          请帮我打开开启舒睡模式
        </p>
      </div>
      <div className="absolute content-stretch flex gap-[8px] items-center left-[20px] top-[260px]" data-node-id="152:61149">
        <div className="border border-solid border-white content-stretch flex gap-[10px] items-center pl-[16px] pr-[20px] py-[12px] relative rounded-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] shrink-0" data-node-id="152:61150" style={{ backgroundImage: "linear-gradient(126.12964425543413deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
          <Icon16Px className="relative shrink-0 size-[16px]" />
          <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[14px] text-center whitespace-nowrap" data-node-id="152:61152">
            看看宝宝在干嘛?
          </p>
        </div>
        <div className="border border-solid border-white content-stretch flex gap-[10px] items-center pl-[16px] pr-[20px] py-[12px] relative rounded-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] shrink-0" data-node-id="152:61153" style={{ backgroundImage: "linear-gradient(119.91681063241515deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
          <Icon16Px className="relative shrink-0 size-[16px]" />
          <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[14px] text-center whitespace-nowrap" data-node-id="152:61155">
            摸一摸松果
          </p>
        </div>
      </div>
      <div className="absolute border border-solid border-white content-stretch flex gap-[8px] items-center left-[20px] pl-[16px] pr-[20px] py-[12px] rounded-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] top-[152px]" data-node-id="152:61156" style={{ backgroundImage: "linear-gradient(134.01466550818253deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
        <Icon16Px className="relative shrink-0 size-[16px]" />
        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[14px] text-center whitespace-nowrap" data-node-id="152:61158">
          3月龄宝宝需要注意什么？
        </p>
      </div>
      <div className="absolute bg-[rgba(0,0,0,0.6)] h-[812px] left-0 top-0 w-[375px]" data-node-id="152:61283" />
      <div className="-translate-x-1/2 absolute bg-[#f7f7f7] bottom-0 content-stretch flex flex-col gap-[16px] items-center left-1/2 min-h-[244px] pt-[20px] rounded-tl-[40px] rounded-tr-[40px] w-[375px]" data-node-id="152:61284" data-name="抽屉">
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-node-id="152:61285">
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="152:61286">
            <div className="content-stretch flex gap-[127px] items-center justify-center px-[20px] relative shrink-0 w-full" data-node-id="152:61287">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.4] not-italic relative shrink-0 text-[#111] text-[18px] whitespace-nowrap" data-node-id="152:61289">
                选择档案
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch flex flex-col items-center justify-center px-[20px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="152:61290">
            <div className="bg-white content-stretch flex flex-col gap-[20px] items-start pt-[20px] relative shrink-0 w-[311px]" data-node-id="152:61291" data-name="Component 27">
              <div className="content-stretch flex gap-[16px] items-center relative rounded-[12px] shrink-0 w-[311px]" data-node-id="152:61292" data-name="档案/家庭成员">
                <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative" data-node-id="I152:61292;4552:157181">
                  <div className="overflow-clip relative rounded-[1150px] shrink-0 size-[46px]" data-node-id="I152:61292;4552:157182" data-name="头像">
                    <div className="absolute contents left-0 top-0" data-node-id="I152:61292;4552:157182;552:40524">
                      <div className="absolute left-0 size-[46px] top-0" data-node-id="I152:61292;4552:157182;552:40525">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="46" src={imgEllipse2852} width="46" />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center min-w-px relative" data-node-id="I152:61292;4552:157183">
                    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I152:61292;4552:157196">
                      <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Medium'] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I152:61292;4552:157184">
                        <p className="leading-[1.5]">兜兜</p>
                      </div>
                      <div className="flex items-center justify-center relative shrink-0" data-node-id="I152:61292;4552:157192">
                        <div className="-scale-y-100 flex-none">
                          <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                            <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I152:61292;4552:157192;475:19904">
                              <div className="-scale-y-100 flex-none rotate-180">
                                <div className="h-[11px] relative w-[5px]">
                                  <div className="absolute inset-[-3.67%_-8.88%_-3.67%_-4.97%]">
                                    <img alt="" className="block max-w-none size-full" src={imgVector48} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#999] text-[12px] w-[min-content]" data-node-id="I152:61292;4552:157185">
                      <p className="leading-[1.5]">女·3个月27天</p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 size-[16px]" data-node-id="I152:61292;4552:157186" data-name="icon_16px/select">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
                </div>
              </div>
              <div className="h-0 relative shrink-0 w-full" data-node-id="152:61293">
                <div className="absolute inset-[-0.25px_0]">
                  <img alt="" className="block max-w-none size-full" src={imgVector84} />
                </div>
              </div>
            </div>
            <a className="bg-white content-stretch cursor-pointer flex flex-col gap-[20px] items-start pt-[20px] relative shrink-0 w-[311px]" data-node-id="152:61294" data-name="Component 26">
              <div className="content-stretch flex gap-[16px] items-center relative rounded-[12px] shrink-0 w-[311px]" data-node-id="152:61295" data-name="档案/家庭成员">
                <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative" data-node-id="I152:61295;4552:157181">
                  <div className="overflow-clip relative rounded-[1150px] shrink-0 size-[46px]" data-node-id="I152:61295;4552:157182" data-name="头像">
                    <div className="absolute contents left-0 top-0" data-node-id="I152:61295;4552:157182;552:40524">
                      <div className="absolute left-0 size-[46px] top-0" data-node-id="I152:61295;4552:157182;552:40525">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="46" src={imgEllipse2853} width="46" />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center min-w-px relative" data-node-id="I152:61295;4552:157183">
                    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I152:61295;4552:157196">
                      <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Medium'] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[14px] text-left whitespace-nowrap" data-node-id="I152:61295;4552:157184">
                        <p className="leading-[1.5]">小壳宝</p>
                      </div>
                      <div className="flex items-center justify-center relative shrink-0" data-node-id="I152:61295;4552:157192">
                        <div className="-scale-y-100 flex-none">
                          <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                            <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I152:61295;4552:157192;475:19904">
                              <div className="-scale-y-100 flex-none rotate-180">
                                <div className="h-[11px] relative w-[5px]">
                                  <div className="absolute inset-[-3.67%_-8.88%_-3.67%_-4.97%]">
                                    <img alt="" className="block max-w-none size-full" src={imgVector48} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#999] text-[12px] text-left w-[min-content]" data-node-id="I152:61295;4552:157185">
                      <p className="leading-[1.5]">男·1岁27天</p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 size-[16px]" data-node-id="I152:61295;4552:157186" data-name="icon_16px/select">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect1} />
                </div>
              </div>
              <div className="h-0 relative shrink-0 w-full" data-node-id="152:61296">
                <div className="absolute inset-[-0.25px_0]">
                  <img alt="" className="block max-w-none size-full" src={imgVector84} />
                </div>
              </div>
            </a>
            <div className="bg-white content-stretch flex flex-col gap-[20px] items-start pt-[20px] relative shrink-0 w-[311px]" data-node-id="152:61297" data-name="Component 28">
              <div className="content-stretch flex gap-[16px] items-center relative rounded-[12px] shrink-0 w-[311px]" data-node-id="152:61298" data-name="档案/家庭成员">
                <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative" data-node-id="I152:61298;4552:157181">
                  <div className="relative shrink-0 size-[46px]" data-node-id="I152:61298;4552:157182" data-name="头像">
                    <div className="absolute contents left-0 top-0" data-node-id="I152:61298;4552:157182;4605:163197">
                      <div className="absolute left-0 size-[46px] top-0" data-node-id="I152:61298;4552:157182;4605:163198">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="46" src={imgEllipse2854} width="46" />
                      </div>
                      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[20.791px] left-1/2 top-1/2 w-[21.01px]" data-node-id="I152:61298;4552:157182;4605:163205" data-name="Subtract">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract} />
                      </div>
                      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[calc(50%-0.88px)] size-[20.736px] top-[calc(50%+1.25px)]" data-node-id="I152:61298;4552:157182;4605:163200">
                        <div className="-rotate-45 flex-none">
                          <div className="bg-[#d9d9d9] h-[27.6px] relative rounded-[18.4px] w-[1.725px]" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center min-w-px relative" data-node-id="I152:61298;4552:157183">
                    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I152:61298;4552:157196">
                      <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Medium'] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I152:61298;4552:157184">
                        <p className="leading-[1.5]">回答不结合档案信息</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 size-[16px]" data-node-id="I152:61298;4552:157186" data-name="icon_16px/select">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect1} />
                </div>
              </div>
              <div className="h-0 relative shrink-0 w-full" data-node-id="152:61299">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector85} />
              </div>
            </div>
          </div>
        </div>
        <Component className="content-stretch flex flex-col items-start relative shrink-0 w-[375px]" />
      </div>
    </div>
  );
}

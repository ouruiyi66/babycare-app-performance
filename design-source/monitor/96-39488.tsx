const assetPathPrefix = "https://www.figma.com/api/mcp/asset/f668c6ec-0cf3-4aae-b947-6532b46d1008";
const imgProperty1Default = `${assetPathPrefix}/85152b32f85e8be4.svg`;
const imgGroup2053140049 = `${assetPathPrefix}/d18d53a3ebc0534f.svg`;
const imgRectangle34627356 = `${assetPathPrefix}/d3b36a66034059ca.png`;
const imgBabycare1 = `${assetPathPrefix}/22d4e915dbce1be2.png`;
const imgFrame2116769681 = `${assetPathPrefix}/9ee7fb02624fd9b5.svg`;
const imgGroup2053139985 = `${assetPathPrefix}/efaf353979b592fd.svg`;
const imgGroup2053140017 = `${assetPathPrefix}/5a6c634b0c3a451f.svg`;
const imgIcon20Px = `${assetPathPrefix}/7ba83192a36c1c93.svg`;
const imgGroup2053139490 = `${assetPathPrefix}/2b38ba362fffc996.svg`;
const imgGroup2053140022 = `${assetPathPrefix}/51bc70b4a90278e1.svg`;
const imgGroup2053140023 = `${assetPathPrefix}/acf3758596a159de.svg`;
const imgIcon20Px1 = `${assetPathPrefix}/d716811f5a38f3f0.svg`;
const imgIcon24Px = `${assetPathPrefix}/fdcbddb62c499938.svg`;

type Icon20PxProps = {
  className?: string;
  property1?: "Default";
};

function Icon20Px({ className, property1 = "Default" }: Icon20PxProps) {
  return (
    <div className={className || "h-[17.692px] relative w-[20px]"} data-node-id="1:4238">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProperty1Default} />
    </div>
  );
}

type Icon32PxProps = {
  className?: string;
  property1?: "声音" | "语音";
};

function Icon32Px({ className, property1 = "声音" }: Icon32PxProps) {
  const is = property1 === "语音";
  return (
    <div className={className || "relative size-[32px]"} id={is ? "node-68_31996" : "node-68_31994"}>
      {property1 === "声音" && <Icon20Px className="-translate-x-1/2 -translate-y-1/2 absolute h-[17.692px] left-1/2 top-[calc(50%-0.15px)] w-[20px]" />}
      {is && (
        <div className="absolute h-[14.577px] left-[8.5px] top-[9px] w-[15px]" data-node-id="68:31997">
          <div className="absolute inset-[-13.72%_-6.67%_-6.86%_-6.67%]">
            <img alt="" className="block max-w-none size-full" src={imgGroup2053140049} />
          </div>
        </div>
      )}
    </div>
  );
}

export default function Component8() {
  return (
    <div className="bg-[#101010] relative size-full" data-node-id="96:39488" data-name="8全屏查看">
      <div className="absolute h-[375px] left-[73px] top-0 w-[666px]" data-node-id="96:39489">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[375px] left-1/2 top-1/2 w-[666px]" data-node-id="96:39490">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle34627356} />
        </div>
        <div className="absolute flex h-[102px] items-center justify-center left-0 top-0 w-[666px]" data-node-id="96:39491">
          <div className="-scale-y-100 flex-none">
            <div className="bg-gradient-to-b from-[#00000000] h-[102px] relative to-[#00000080] w-[666px]" />
          </div>
        </div>
        <div className="absolute bg-gradient-to-b bottom-0 from-[#00000000] h-[152px] left-0 to-[#00000080] w-[666px]" data-node-id="96:39492" />
        <div className="absolute border-[#e10042] border-[0.5px] border-solid h-[205px] left-[254px] opacity-50 top-[65px] w-[333px]" data-node-id="96:39493" data-name="核心画面框" />
        <div className="absolute content-stretch flex items-center justify-between left-[16px] top-[16px] w-[634px]" data-node-id="96:39494">
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="96:39495" data-name="时间">
            <div className="relative shrink-0 size-[16px]" data-node-id="96:39496">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769681} />
            </div>
            <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="96:39498">
              2026/08/04 14:00:00
            </p>
          </div>
          <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-node-id="96:39499" data-name="状态信息">
            <div className="content-stretch flex items-center pt-[2px] relative shrink-0" data-node-id="96:39500">
              <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-node-id="96:39501">
                <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="96:39502" data-name="icon_16px/设备状态">
                  <div className="absolute inset-[20.31%_35.16%]" data-node-id="I96:39502;51:9380">
                    <div className="absolute inset-[-12.63%_-25.26%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup2053139985} />
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="96:39503">
                  26.7℃
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center pt-[2px] relative shrink-0" data-node-id="96:39504">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="96:39505" data-name="icon_16px/设备状态">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-node-id="I96:39505;4045:22467" data-name="icon_16px/WIFI信号">
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-node-id="I96:39505;4045:22467;475:19532" data-name="wifi">
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-1/2 top-[calc(50%-0.25px)]" data-node-id="I96:39505;4045:22467;475:19533">
                      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[11.763px] left-1/2 top-[calc(50%-0.25px)] w-[15.714px]" data-node-id="I96:39505;4045:22467;475:19534">
                        <div className="absolute inset-[-6.38%_-3.53%_0_-3.53%]">
                          <img alt="" className="block max-w-none size-full" src={imgGroup2053140017} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="96:39506">
              高清1080P
            </p>
            <div className="relative shrink-0 size-[24px]" data-node-id="96:39507" data-name="icon_32px/看护器功能">
              <div className="absolute contents left-0 top-0" data-node-id="I96:39507;51:9260">
                <div className="absolute left-0 size-[24px] top-0" data-node-id="I96:39507;51:9261">
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[13.269px] left-1/2 top-[calc(50%-0.12px)] w-[15px]" data-node-id="I96:39507;51:9266" data-name="icon_20px">
                    <div className="absolute inset-[0_-5%_-7.39%_0]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon20Px} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute left-[36px] size-[128px] top-[211px]" data-node-id="96:39508" data-name="遥控">
          <div className="absolute contents left-0 top-0" data-node-id="96:39509">
            <div className="absolute left-0 size-[128px] top-0" data-node-id="96:39510">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053139490} />
            </div>
          </div>
        </div>
        <div className="-translate-x-1/2 absolute content-stretch flex h-[42px] items-center justify-between left-[calc(50%+153.5px)] top-[297px] w-[311px]" data-node-id="96:39519" data-name="btn group">
          <div className="h-[42px] relative shrink-0 w-[62px]" data-node-id="96:39520" data-name="btn">
            <div className="-translate-y-1/2 absolute backdrop-blur-[5px] bg-[#ffffff26] border border-solid border-white h-[42px] left-0 rounded-[26px] top-1/2 w-[62px]" data-node-id="96:39521" data-name="background" />
            <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[32px] top-1/2" data-node-id="96:39522" data-name="icon_32px/看护器功能">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[16.204px] left-1/2 top-[calc(50%-0.5px)] w-[18px]" data-node-id="I96:39522;7788:102482">
                <div className="absolute inset-[-6.17%_-11.11%_-12.34%_-11.11%]">
                  <img alt="" className="block max-w-none size-full" src={imgGroup2053140022} />
                </div>
              </div>
            </div>
          </div>
          <div className="h-[42px] relative shrink-0 w-[62px]" data-node-id="96:39523" data-name="btn">
            <div className="-translate-y-1/2 absolute backdrop-blur-[5px] bg-[#ffffff26] border border-solid border-white h-[42px] left-[-0.33px] rounded-[26px] top-1/2 w-[62px]" data-node-id="96:39524" data-name="background" />
            <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[32px] top-1/2" data-node-id="96:39525" data-name="icon_32px/操作">
              <div className="absolute inset-[25.39%_12.41%]" data-node-id="I96:39525;499:7968">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053140023} />
              </div>
            </div>
          </div>
          <div className="h-[42px] relative shrink-0 w-[62px]" data-node-id="96:39526" data-name="btn">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute backdrop-blur-[5px] bg-[#ffffff26] border border-solid border-white h-[42px] left-[calc(50%-0.33px)] rounded-[26px] top-1/2 w-[62px]" data-node-id="96:39527" data-name="background" />
            <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[32px] top-1/2" data-node-id="96:39528" data-name="icon_32px-声音">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[17.692px] left-1/2 top-[calc(50%-0.15px)] w-[20px]" data-node-id="I96:39528;51:9224" data-name="icon_20px">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20Px1} />
              </div>
            </div>
          </div>
          <div className="h-[42px] relative shrink-0 w-[62px]" data-node-id="96:39529" data-name="btn">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute backdrop-blur-[5px] bg-[#ffffff26] border border-solid border-white h-[42px] left-1/2 rounded-[26px] top-1/2 w-[62px]" data-node-id="96:39530" data-name="background" />
            <Icon32Px className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[32px] top-1/2" property1="语音" />
          </div>
        </div>
        <div className="absolute bottom-[8px] h-[20px] right-[8px] w-[100px]" data-node-id="96:39532" data-name="Logo切图">
          <div className="absolute h-[19.049px] left-0 top-[0.5px] w-[94.951px]" data-node-id="96:39533" data-name="Babycare纯文字 白 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBabycare1} />
          </div>
        </div>
        <div className="absolute bg-[red] h-[54px] left-[603px] opacity-20 top-[5px] w-[66px]" data-node-id="20:9002" />
      </div>
      <div className="absolute flex items-center justify-center left-[24px] size-[24px] top-[16px]" data-node-id="96:39534">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="relative size-[24px]" data-name="icon_24px/箭头">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
          </div>
        </div>
      </div>
      <div className="absolute bg-[red] h-[54px] left-[7px] opacity-20 top-[11px] w-[66px]" data-node-id="20:9000" />
    </div>
  );
}

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BP = path.join(ROOT, 'behavior_pack_Ns7tlI0C');
const RP = path.join(ROOT, 'resource_pack_qyS2hHmF');
const NS = 'emomcemclttjdt';
const VERSION = '1.21.40';
const PACK_VERSION = [1, 0, 6];

const COLORS = [
  ['white', '白色', 'wool_colored_white'], ['orange', '橙色', 'wool_colored_orange'],
  ['magenta', '品红色', 'wool_colored_magenta'], ['light_blue', '淡蓝色', 'wool_colored_light_blue'],
  ['yellow', '黄色', 'wool_colored_yellow'], ['lime', '黄绿色', 'wool_colored_lime'],
  ['pink', '粉红色', 'wool_colored_pink'], ['gray', '灰色', 'wool_colored_gray'],
  ['light_gray', '淡灰色', 'wool_colored_silver'], ['cyan', '青色', 'wool_colored_cyan'],
  ['purple', '紫色', 'wool_colored_purple'], ['blue', '蓝色', 'wool_colored_blue'],
  ['brown', '棕色', 'wool_colored_brown'], ['green', '绿色', 'wool_colored_green'],
  ['red', '红色', 'wool_colored_red'], ['black', '黑色', 'wool_colored_black'],
];

const BASES = [
  ['oak', '橡木', 'planks_oak', 'wood'], ['spruce', '云杉木', 'planks_spruce', 'wood'],
  ['birch', '白桦木', 'planks_birch', 'wood'], ['jungle', '丛林木', 'planks_jungle', 'wood'],
  ['acacia', '金合欢木', 'planks_acacia', 'wood'], ['dark_oak', '深色橡木', 'planks_big_oak', 'wood'],
  ['mangrove', '红树木', 'mangrove_planks', 'wood'], ['cherry', '樱花木', 'cherry_planks', 'wood'],
  ['bamboo', '竹板', 'bamboo_planks', 'wood'], ['bamboo_mosaic', '竹马赛克', 'bamboo_mosaic', 'wood'],
  ['crimson', '绯红木', 'huge_fungus/crimson_planks', 'wood'], ['warped', '诡异木', 'huge_fungus/warped_planks', 'wood'],
  ['stone', '石头', 'stone', 'stone'], ['cobblestone', '圆石', 'cobblestone', 'stone'],
  ['mossy_cobblestone', '苔石', 'cobblestone_mossy', 'stone'], ['stone_brick', '石砖', 'stonebrick', 'stone'],
  ['mossy_stone_brick', '苔石砖', 'stonebrick_mossy', 'stone'], ['brick', '砖块', 'brick', 'stone'],
  ['sandstone', '砂岩', 'sandstone_normal', 'stone', 'sandstone_top'], ['smooth_sandstone', '平滑砂岩', 'sandstone_smooth', 'stone'],
  ['cut_sandstone', '切制砂岩', 'sandstone_carved', 'stone'], ['red_sandstone', '红砂岩', 'red_sandstone_normal', 'stone', 'red_sandstone_top'],
  ['smooth_red_sandstone', '平滑红砂岩', 'red_sandstone_smooth', 'stone'], ['cut_red_sandstone', '切制红砂岩', 'red_sandstone_carved', 'stone'],
  ['quartz', '石英', 'quartz_block_side', 'stone', 'quartz_block_top'], ['purpur', '紫珀', 'purpur_block', 'stone'],
  ['prismarine', '海晶石', 'prismarine_rough', 'stone'], ['prismarine_brick', '海晶石砖', 'prismarine_bricks', 'stone'],
  ['dark_prismarine', '暗海晶石', 'prismarine_dark', 'stone'], ['nether_brick', '下界砖', 'nether_brick', 'stone'],
  ['red_nether_brick', '红色下界砖', 'red_nether_brick', 'stone'], ['blackstone', '黑石', 'blackstone', 'stone'],
  ['polished_blackstone', '磨制黑石', 'polished_blackstone', 'stone'], ['polished_blackstone_brick', '磨制黑石砖', 'polished_blackstone_bricks', 'stone'],
  ['deepslate', '深板岩', 'deepslate/deepslate', 'stone'], ['cobbled_deepslate', '深板岩圆石', 'deepslate/cobbled_deepslate', 'stone'],
  ['polished_deepslate', '磨制深板岩', 'deepslate/polished_deepslate', 'stone'], ['deepslate_brick', '深板岩砖', 'deepslate/deepslate_bricks', 'stone'],
  ['deepslate_tile', '深板岩瓦', 'deepslate/deepslate_tiles', 'stone'], ['tuff', '凝灰岩', 'tuff', 'stone'],
  ['polished_tuff', '磨制凝灰岩', 'polished_tuff', 'stone'], ['tuff_brick', '凝灰岩砖', 'tuff_bricks', 'stone'],
  ['mud_brick', '泥砖', 'mud_bricks', 'stone'], ['end_stone_brick', '末地石砖', 'end_bricks', 'stone'],
];

// Bedrock item identifiers are not always the same as the block/material
// names used by this generator. A missing entry means that vanilla has no
// matching stair or slab, so that combination is not generated.
const SOURCE_ITEMS = {
  stone: { slab: 'minecraft:normal_stone_slab', stairs: 'minecraft:normal_stone_stairs' },
  cobblestone: { slab: 'minecraft:cobblestone_slab', stairs: 'minecraft:stone_stairs' },
  prismarine_brick: { slab: 'minecraft:prismarine_brick_slab', stairs: 'minecraft:prismarine_bricks_stairs' },
  cut_sandstone: { slab: 'minecraft:cut_sandstone_slab', stairs: null },
  cut_red_sandstone: { slab: 'minecraft:cut_red_sandstone_slab', stairs: null },
  deepslate: { slab: null, stairs: null },
  end_stone_brick: { slab: 'minecraft:end_stone_brick_slab', stairs: 'minecraft:end_brick_stairs' },
};

function sourceItem(base, kind) {
  if (SOURCE_ITEMS[base] && Object.prototype.hasOwnProperty.call(SOURCE_ITEMS[base], kind)) {
    return SOURCE_ITEMS[base][kind];
  }
  return `minecraft:${base}_${kind}`;
}

function write(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, typeof value === 'string' ? value : JSON.stringify(value, null, 4) + '\n', 'utf8');
}

function updateManifest(file) {
  const manifest = JSON.parse(fs.readFileSync(file, 'utf8'));
  manifest.header.min_engine_version = VERSION.split('.').map(Number);
  manifest.header.version = PACK_VERSION;
  for (const module of manifest.modules || []) module.version = PACK_VERSION;
  for (const dependency of manifest.dependencies || []) dependency.version = PACK_VERSION;
  write(file, manifest);
}

function clearGeneratedJson(directory) {
  if (!fs.existsSync(directory)) return;
  for (const name of fs.readdirSync(directory)) {
    if (name.startsWith('carpeted_') && name.endsWith('.json')) {
      fs.rmSync(path.join(directory, name), { force: true });
    }
  }
}

clearGeneratedJson(path.join(BP, 'blocks'));
clearGeneratedJson(path.join(BP, 'recipes'));
clearGeneratedJson(path.join(BP, 'loot_tables', 'blocks'));

function cube(origin, size, top = 'base_top') {
  const sides = {};
  for (const side of ['north', 'south', 'west', 'east', 'down']) {
    sides[side] = { uv: [0, 0], uv_size: [16, 16], material_instance: 'base' };
  }
  sides.up = { uv: [0, 0], uv_size: [16, 16], material_instance: top };
  return { origin, size, uv: sides };
}

function carpetCube(origin, size) {
  const uv = {};
  for (const side of ['north', 'south', 'west', 'east', 'down', 'up']) {
    uv[side] = { uv: [0, 0], uv_size: [16, 16], material_instance: 'carpet' };
  }
  return { origin, size, uv };
}

function stairAabb(direction) {
  const lower = { min: [0.0, 0.0, 0.0], max: [1.0, 0.5, 1.0] };
  const upper = {
    south: { min: [0.0, 0.5, 0.5], max: [1.0, 1.0, 1.0] },
    west: { min: [0.0, 0.5, 0.0], max: [0.5, 1.0, 1.0] },
    north: { min: [0.0, 0.5, 0.0], max: [1.0, 1.0, 0.5] },
    east: { min: [0.5, 0.5, 0.0], max: [1.0, 1.0, 1.0] },
  }[direction];
  const boxes = [lower, upper];
  return { collision: boxes, clip: boxes };
}

const geometry = {
  format_version: VERSION,
  'minecraft:geometry': [
    { description: { identifier: `geometry.${NS}.carpeted_slab`, texture_width: 16, texture_height: 16, visible_bounds_width: 2, visible_bounds_height: 1, visible_bounds_offset: [0, 0.5, 0] }, bones: [
      { name: 'base', pivot: [0, 0, 0], cubes: [cube([-8, 0, -8], [16, 8, 16])] },
      { name: 'carpet', pivot: [0, 0, 0], cubes: [carpetCube([-8, 8, -8], [16, 1, 16])] },
    ] },
    { description: { identifier: `geometry.${NS}.carpeted_stairs`, texture_width: 16, texture_height: 16, visible_bounds_width: 2, visible_bounds_height: 2, visible_bounds_offset: [0, 0.5, 0] }, item_display_transforms: {
        // In Bedrock 1.21.40 the GUI default is [30, 45, 0]. Use the
        // opposite Y angle so the stair icon shows its front instead of back.
        gui: { rotation: [30, 225, 0], translation: [0, 0, 0], scale: [0.625, 0.625, 0.625] },
    }, bones: [
      { name: 'base_lower', pivot: [0, 0, 0], cubes: [cube([-8, 0, -8], [16, 8, 16])] },
      { name: 'base_upper', pivot: [0, 0, 0], cubes: [cube([-8, 8, 0], [16, 8, 8])] },
      { name: 'carpet_lower', pivot: [0, 0, 0], cubes: [carpetCube([-8, 8, -8], [16, 1, 8])] },
      { name: 'carpet_upper', pivot: [0, 0, 0], cubes: [carpetCube([-8, 16, 0], [16, 1, 8])] },
    ] },
  ],
};
write(path.join(RP, 'models', 'blocks', 'carpeted.geo.json'), geometry);

const terrain = { resource_pack_name: 'carpeted_netease', texture_name: 'atlas.terrain', texture_data: {} };
const sounds = { format_version: VERSION };
const zh = [];
const en = [];
const groups = [];
const sourceToCustom = { stairs: {}, slab: {} };

for (const baseEntry of BASES) {
  const [base, baseLabel, baseTexture, sound, explicitTop] = baseEntry;
  const topTexture = explicitTop || baseTexture;
  for (const kind of ['stairs', 'slab']) {
    const source = sourceItem(base, kind);
    if (!source) continue;
    sourceToCustom[kind][source] = {};
    const groupList = [];
    for (const [color, colorLabel, carpetTexture] of COLORS) {
      const block = `carpeted_${kind}_${base}_${color}`;
      const id = `${NS}:${block}`;
      const customBase = `${NS}_base_${kind}_${base}`;
      const customTop = `${NS}_base_${kind}_${base}_top`;
      const customCarpet = `${NS}_carpet_${color}`;
      terrain.texture_data[customBase] ||= { textures: `textures/blocks/${baseTexture}` };
      terrain.texture_data[customTop] ||= { textures: `textures/blocks/${topTexture}` };
      terrain.texture_data[customCarpet] ||= { textures: `textures/blocks/${carpetTexture}` };
      sounds[id] = { sound };
      sourceToCustom[kind][source][color] = id;
      groupList.push(id);
      const display = kind === 'stairs' ? '楼梯' : '台阶';
      zh.push(`tile.${id}.name=地毯${display}（${baseLabel}${colorLabel}）`);
      en.push(`tile.${id}.name=Carpeted ${kind === 'stairs' ? 'Stairs' : 'Slab'} (${base.replaceAll('_', ' ')}, ${color.replaceAll('_', ' ')})`);
      const components = {
        'minecraft:geometry': `geometry.${NS}.carpeted_${kind}`,
        'minecraft:material_instances': {
          base: { texture: customBase, render_method: 'opaque' },
          base_top: { texture: customTop, render_method: 'opaque' },
          carpet: { texture: customCarpet, render_method: 'opaque' },
        },
        'minecraft:destructible_by_mining': { seconds_to_destroy: sound === 'wood' ? 1.0 : 1.5 },
        'minecraft:destructible_by_explosion': { explosion_resistance: 3.0 },
        'minecraft:loot': `loot_tables/blocks/${block}.json`,
      };
      if (kind === 'slab') {
        components['minecraft:collision_box'] = { origin: [-8, 0, -8], size: [16, 8, 16] };
        components['minecraft:selection_box'] = { origin: [-8, 0, -8], size: [16, 8, 16] };
      } else {
        components['netease:aabb'] = stairAabb('south');
        components['netease:solid'] = { value: false };
      }
      const blockJson = {
        format_version: VERSION,
        'minecraft:block': {
          description: {
            identifier: id,
            category: 'carpeted',
            traits: { 'minecraft:placement_direction': { enabled_states: ['minecraft:cardinal_direction'] } },
          },
          components,
          permutations: [
            // Match the cardinal-direction rotation convention used by the
            // NetEase stair reference blocks: east=90 and west=270.
            ['south', [0, 0, 0]], ['east', [0, 90, 0]], ['north', [0, 180, 0]], ['west', [0, 270, 0]],
          ].map(([direction, rotation]) => ({
            condition: `q.block_state('minecraft:cardinal_direction') == '${direction}'`,
            components: {
              'minecraft:transformation': { rotation },
              ...(kind === 'stairs' ? { 'netease:aabb': stairAabb(direction) } : {}),
            },
          })),
        },
      };
      write(path.join(BP, 'blocks', `${block}.json`), blockJson);
      write(path.join(BP, 'loot_tables', 'blocks', `${block}.json`), {
        pools: [
          { rolls: 1, entries: [{ type: 'item', name: source }] },
          { rolls: 1, entries: [{ type: 'item', name: `minecraft:${color}_carpet` }] },
        ],
      });
      write(path.join(BP, 'recipes', `${block}.json`), {
        format_version: VERSION,
        'minecraft:recipe_shapeless': {
          description: { identifier: `${NS}:recipe_${block}` },
          tags: ['crafting_table'],
          group: `carpeted_${base}_${kind}`,
          unlock: [
            { item: source },
            { item: `minecraft:${color}_carpet` },
          ],
          ingredients: [
            { item: source },
            { item: `minecraft:${color}_carpet` },
          ],
          result: { item: id, count: 1 },
        },
      });
    }
    if (!groupList.length) continue;
    const groupKind = kind === 'stairs' ? 'stairs' : 'slabs';
    groups.push({
      group_name: `itemGroup.name.carpeted.${base}.${groupKind}`,
      icon: `${NS}:carpeted_${kind}_${base}_white`,
      list: groupList,
    });
    zh.push(`itemGroup.name.carpeted.${base}.${groupKind}=地毯${baseLabel}${kind === 'stairs' ? '楼梯' : '台阶'}`);
    en.push(`itemGroup.name.carpeted.${base}.${groupKind}=Carpeted ${base.replaceAll('_', ' ')} ${kind === 'stairs' ? 'Stairs' : 'Slabs'}`);
  }
}

zh.unshift('itemCategory.name.carpeted=地毯楼梯台阶');
en.unshift('itemCategory.name.carpeted=Carpeted Stairs and Slabs');

write(path.join(BP, 'netease_tab', 'category_config.json'), {
  category: [
    {
      name: 'carpeted',
      labelText: 'itemCategory.name.carpeted',
      icon: 'textures/ui/carpeted_tab',
      sort_by_identifier: false,
    },
  ],
});
write(path.join(BP, 'netease_group', 'group_config.json'), { groups });
write(path.join(RP, 'textures', 'terrain_texture.json'), terrain);
write(path.join(RP, 'blocks.json'), sounds);
write(path.join(RP, 'texts', 'languages.json'), ['en_US', 'zh_CN']);
write(path.join(RP, 'texts', 'zh_CN.lang'), zh.join('\n') + '\n');
write(path.join(RP, 'texts', 'en_US.lang'), en.join('\n') + '\n');
updateManifest(path.join(BP, 'manifest.json'));
updateManifest(path.join(RP, 'manifest.json'));

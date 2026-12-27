Action menu off a button. Destructive items use tone="red" and go last after a divider.
<DropdownMenu trigger={<Button icon={<Icon name="MoreHorizontal"/>}/>} items={[{label:'Edit',icon:'Pencil',shortcut:'E'},'-',{label:'Delete',icon:'Trash2',tone:'red'}]}/>
